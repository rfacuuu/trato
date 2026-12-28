#!/usr/bin/env node
// HTTP-level tests for the console server. Runs against a throwaway state dir,
// so it never touches the drafts you are working with.
//   node test/console-tests.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const STATE = '/tmp/trato-console-tests';
const PORT = 4199;
const BASE = `http://127.0.0.1:${PORT}`;

fs.rmSync(STATE, { recursive: true, force: true });
fs.mkdirSync(STATE, { recursive: true });
for (const file of ['owner.env', 'contacts.json']) {
  const from = path.join(ROOT, '.state', file);
  if (fs.existsSync(from)) fs.copyFileSync(from, path.join(STATE, file));
}
// Un clon limpio no tiene .state/owner.env (esta gitignoreado): se genera una cuenta
// descartable para que la consola arranque igual.
if (!fs.existsSync(path.join(STATE, 'owner.env'))) {
  const { Keypair } = await import('@stellar/stellar-sdk');
  fs.writeFileSync(path.join(STATE, 'owner.env'), `TRATO_OWNER_SECRET=${Keypair.random().secret()}\n`);
}

const server = spawn(process.execPath, [path.join(ROOT, 'console', 'server.mjs')], {
  env: { ...process.env, PORT: String(PORT), TRATO_STATE_DIR: STATE },
  stdio: ['ignore', 'pipe', 'inherit'],
});
await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('el servidor no arranco')), 15000);
  server.stdout.on('data', (chunk) => {
    if (String(chunk).includes('console en')) {
      clearTimeout(timer);
      resolve();
    }
  });
});

const get = async (p) => {
  const res = await fetch(BASE + p);
  return { status: res.status, body: await res.json() };
};
const post = async (p, body, raw) => {
  const res = await fetch(BASE + p, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: raw !== undefined ? raw : JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
};

let passed = 0;
let skipped = 0;
const failures = [];
async function test(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`ok   ${name}`);
  } catch (err) {
    failures.push(`${name}: ${err.message}`);
    console.log(`FAIL ${name} -> ${err.message}`);
  }
}
const eq = (a, b, what) => {
  if (a !== b) throw new Error(`${what}: esperaba ${b}, vino ${a}`);
};

await test('GET /api/state trae contrato, red y listas', async () => {
  const { status, body } = await get('/api/state');
  eq(status, 200, 'status');
  eq(body.network, 'testnet', 'red');
  if (!body.contract_id || !Array.isArray(body.drafts) || !Array.isArray(body.deliveries)) {
    throw new Error('faltan campos');
  }
});

await test('POST /api/parse devuelve el brief interpretado', async () => {
  const { status, body } = await post('/api/parse', { brief: 'le hice el logo a Kiosco Luz por 250 USDC, 80/20 con Sofi, entrego el 10' });
  eq(status, 200, 'status');
  eq(body.price_usdc, '250', 'precio');
  eq(body.splits[0].pct, 80, 'reparto');
});

await test('POST /api/build guarda un borrador', async () => {
  const { status, body } = await post('/api/build', {
    brief: 'logo', title: 'Logo - Kiosco Luz', price_usdc: '250',
    splits: [{ label: 'owner', pct: 80 }, { label: 'Sofi', pct: 20 }], source: 'console',
  });
  eq(status, 200, 'status');
  if (!body.draft_id) throw new Error('sin draft_id');
  eq(body.splits.reduce((a, s) => a + s.bps, 0), 10000, 'bps');
});

await test('POST /api/build rechaza un reparto que no suma 100', async () => {
  const { status, body } = await post('/api/build', {
    brief: 'logo', title: 'x', price_usdc: '250',
    splits: [{ label: 'owner', pct: 80 }, { label: 'Sofi', pct: 10 }],
  });
  eq(status, 400, 'status');
  if (!/suma/i.test(body.error)) throw new Error(`error: ${body.error}`);
});

await test('POST /api/build con JSON roto no tumba el servidor', async () => {
  const { status } = await post('/api/build', null, '{"title":');
  eq(status, 400, 'status');
  const after = await get('/api/state');
  eq(after.status, 200, 'el servidor sigue vivo');
});

await test('POST /api/contacts guarda una direccion y el build la usa', async () => {
  const address = 'GCQGABPJQ6QZ7SSEE46BBFJHZKFRNMMVL7DXONULVW4JF47CKKVVXY57';
  const saved = await post('/api/contacts', { label: 'Sofi', address });
  eq(saved.status, 200, 'status');
  const built = await post('/api/build', {
    brief: 'logo', title: 'Logo con direccion', price_usdc: '250',
    splits: [{ label: 'owner', pct: 80 }, { label: 'Sofi', pct: 20 }],
  });
  const sofi = built.body.splits.find((s) => s.label === 'Sofi');
  eq(sofi.address, address, 'direccion resuelta');
});

await test('POST /api/contacts rechaza una direccion invalida', async () => {
  const { status, body } = await post('/api/contacts', { label: 'Nadie', address: 'no-es-una-cuenta' });
  eq(status, 400, 'status');
  if (!/Stellar/i.test(body.error)) throw new Error(`error: ${body.error}`);
});

await test('GET /api/contacts devuelve el mapa', async () => {
  const { status, body } = await get('/api/contacts');
  eq(status, 200, 'status');
  if (!body.sofi) throw new Error('falta sofi');
});

/**
 * Leer una entrega de la cadena necesita una cuenta con fondos en testnet. Si no hay red o la
 * cuenta no existe, el test se saltea con un mensaje claro en vez de teñir la matriz de rojo.
 * TRATO_TEST_NO_CHAIN=1 lo saltea a proposito (sirve para correr sin red).
 */
async function cadenaLista() {
  if (process.env.TRATO_TEST_NO_CHAIN === '1') return { si: false, motivo: 'TRATO_TEST_NO_CHAIN=1' };
  try {
    const { rpc, Keypair } = await import('@stellar/stellar-sdk');
    const servidor = new rpc.Server('https://soroban-testnet.stellar.org');
    const secreto = fs.readFileSync(path.join(STATE, 'owner.env'), 'utf8').trim().split('=')[1];
    const cuenta = Keypair.fromSecret(secreto).publicKey();
    try {
      await servidor.getAccount(cuenta);
      return { si: true };
    } catch (error) {
      const fondeo = await fetch(`https://friendbot.stellar.org/?addr=${cuenta}`).catch(() => null);
      if (fondeo && fondeo.ok) {
        await new Promise((listo) => setTimeout(listo, 4000));
        await servidor.getAccount(cuenta);
        return { si: true };
      }
      return { si: false, motivo: 'la cuenta de prueba no está fondeada y Friendbot no respondió' };
    }
  } catch (error) {
    return { si: false, motivo: `sin red para leer la cadena (${String(error.message).slice(0, 60)})` };
  }
}

const cadena = await cadenaLista();
if (cadena.si) {
  await test('GET /api/delivery/:id lee el estado del contrato', async () => {
    const { status, body } = await get('/api/delivery/1');
    eq(status, 200, 'status');
    if (!['Created', 'Paid', 'Closed', 'Refunded'].includes(body.status)) throw new Error(`estado ${body.status}`);
  });
} else {
  skipped += 1;
  console.log(`skip GET /api/delivery/:id lee el estado del contrato -> ${cadena.motivo}`);
}

await test('una ruta desconocida da 404', async () => {
  const { status } = await get('/api/nada');
  eq(status, 404, 'status');
});

console.log(`\n${passed} ok, ${skipped} salteados, ${failures.length} fallidos`);
server.kill();
fs.rmSync(STATE, { recursive: true, force: true });
if (failures.length) {
  for (const f of failures) console.log(`- ${f}`);
  process.exit(1);
}
