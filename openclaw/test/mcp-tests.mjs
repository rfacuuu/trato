#!/usr/bin/env node
// Test matrix for the Trato MCP server. Speaks the same JSON-RPC an agent runtime uses.
//   node test/mcp-tests.mjs           # offline: parsing, validation, error paths, chain reads
//   node test/mcp-tests.mjs --chain   # also creates one delivery on testnet and checks the hash
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
import fs from 'node:fs';

// Tests run against a throwaway state dir so they never touch real drafts.
if (!process.env.TRATO_STATE_DIR) {
  const state = '/tmp/trato-test-state';
  fs.rmSync(state, { recursive: true, force: true });
  fs.mkdirSync(state, { recursive: true });
  const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.state');
  const { Keypair } = await import('@stellar/stellar-sdk');
  // Un clon limpio no tiene .state/owner.env (esta gitignoreado): se genera una cuenta
  // descartable para que la matriz corra igual.
  if (fs.existsSync(path.join(src, 'owner.env'))) {
    fs.copyFileSync(path.join(src, 'owner.env'), path.join(state, 'owner.env'));
  } else {
    fs.writeFileSync(path.join(state, 'owner.env'), `TRATO_OWNER_SECRET=${Keypair.random().secret()}\n`);
  }
  // Only the owner is a known contact here, so the "missing address" case stays a real miss.
  const secret = (fs.readFileSync(path.join(state, 'owner.env'), 'utf8').match(/=(\S+)/) || [])[1];
  const contacts = secret ? { owner: Keypair.fromSecret(secret).publicKey() } : {};
  fs.writeFileSync(path.join(state, 'contacts.json'), JSON.stringify(contacts, null, 2));
  process.env.TRATO_STATE_DIR = state;
}

const withChain = process.argv.includes('--chain');
const child = spawn(process.execPath, [path.join(HERE, '..', 'mcp', 'trato-mcp.mjs')], {
  stdio: ['pipe', 'pipe', 'inherit'],
});
const rl = createInterface({ input: child.stdout });
const waiters = new Map();
let nextId = 1;
rl.on('line', (line) => {
  const msg = JSON.parse(line);
  const resolve = waiters.get(msg.id);
  if (resolve) {
    waiters.delete(msg.id);
    resolve(msg);
  }
});

function call(method, params) {
  const id = nextId++;
  child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
  return new Promise((resolve) => waiters.set(id, resolve));
}

async function raw(name, args = {}) {
  const res = await call('tools/call', { name, arguments: args });
  return { isError: Boolean(res.result.isError), text: res.result.content[0].text };
}
async function ok(name, args = {}) {
  const res = await raw(name, args);
  if (res.isError) throw new Error(`${name} devolvio error: ${res.text}`);
  return JSON.parse(res.text);
}
async function fails(name, args = {}, match) {
  const res = await raw(name, args);
  if (!res.isError) throw new Error(`${name} tenia que fallar y no fallo`);
  if (match && !new RegExp(match, 'i').test(res.text)) {
    throw new Error(`${name} fallo con otro mensaje: ${res.text}`);
  }
  return res.text;
}

let passed = 0;
const failures = [];
let skipped = 0;
function skip(name, reason) {
  skipped += 1;
  console.log(`skip ${name} -> ${reason}`);
}

/**
 * Los tests que leen la cadena necesitan una cuenta con fondos en testnet. Si no hay red o la
 * cuenta no existe, se saltean con un mensaje claro en vez de teñir la matriz de rojo.
 * TRATO_TEST_NO_CHAIN=1 los saltea a proposito (sirve para correr sin red).
 */
async function cadenaLista() {
  if (process.env.TRATO_TEST_NO_CHAIN === '1') return { si: false, motivo: 'TRATO_TEST_NO_CHAIN=1' };
  try {
    const { rpc, Networks } = await import('@stellar/stellar-sdk');
    const servidor = new rpc.Server('https://soroban-testnet.stellar.org');
    const estado = fs.readFileSync(process.env.TRATO_STATE_DIR + '/owner.env', 'utf8').trim().split('=')[1];
    const { Keypair } = await import('@stellar/stellar-sdk');
    const cuenta = Keypair.fromSecret(estado).publicKey();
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

const BRIEF = 'le hice la identidad visual a Café La Casona por 800 USDC, 60/40 con la ilustradora, entrego el 20';

await call('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'trato-tests', version: '1' } });
child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`);

await test('tools/list expone las 6 herramientas', async () => {
  const res = await call('tools/list');
  const names = res.result.tools.map((t) => t.name).sort();
  const expected = [
    'trato_build_delivery', 'trato_create_delivery', 'trato_get_delivery',
    'trato_list_by_owner', 'trato_list_drafts', 'trato_parse_brief',
  ];
  if (JSON.stringify(names) !== JSON.stringify(expected)) throw new Error(`lista inesperada: ${names}`);
  const create = res.result.tools.find((t) => t.name === 'trato_create_delivery');
  if (!create.annotations || create.annotations.readOnlyHint !== false) throw new Error('falta la anotacion de escritura');
});

// Las fechas del brief se resuelven al proximo 20 de diciembre, no a uno fijo: el test se
// rompia solo cuando esa fecha quedaba en el pasado.
function proximoDia(mes, dia) {
  const hoy = new Date();
  let anio = hoy.getUTCFullYear();
  if (new Date(Date.UTC(anio, mes - 1, dia)) <= hoy) anio += 1;
  return `${anio}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

await test('parse_brief saca monto, reparto, cliente y fecha', async () => {
  const p = await ok('trato_parse_brief', { brief: BRIEF });
  if (p.price_usdc !== '800') throw new Error(`precio ${p.price_usdc}`);
  if (p.client !== 'Café La Casona') throw new Error(`cliente ${p.client}`);
  if (p.due !== proximoDia(1, 20)) throw new Error(`fecha ${p.due}`);
  const [a, b] = p.splits;
  if (a.pct !== 60 || b.pct !== 40) throw new Error(`reparto ${JSON.stringify(p.splits)}`);
  if (a.label !== 'owner' || b.label !== 'ilustradora') throw new Error(`etiquetas ${JSON.stringify(p.splits)}`);
  if (p.missing.length) throw new Error(`faltantes ${p.missing}`);
});

await test('parse_brief con 50/30/20 y dos nombres', async () => {
  const p = await ok('trato_parse_brief', {
    brief: 'diseñé la campaña de lanzamiento para Verde Estudio por 1.200 USDC, 50/30/20 con Ana y Beto, entrego el 5 de enero',
  });
  if (p.price_usdc !== '1200') throw new Error(`precio ${p.price_usdc}`);
  const pcts = p.splits.map((s) => s.pct).join('/');
  if (pcts !== '50/30/20') throw new Error(`reparto ${pcts}`);
  if (p.due !== '2027-01-05') throw new Error(`fecha ${p.due}`);
});

await test('parse_brief con cliente de varias palabras, & y monto grande', async () => {
  const p = await ok('trato_parse_brief', {
    brief: 'Le hice la campaña de lanzamiento y la producción audiovisual completa a Estudio Jurídico Fernández & Asociados por 1.250.000 USDC, 40/30/30 con Cami y el estudio de animación Rodríguez Hermanos, entrego el 15 de febrero',
  });
  if (p.price_usdc !== '1250000') throw new Error(`precio ${p.price_usdc}`);
  if (p.client !== 'Estudio Jurídico Fernández & Asociados') throw new Error(`cliente ${p.client}`);
  if (p.splits.length !== 3) throw new Error(`partes ${p.splits.length}`);
  if (p.splits[2].label !== 'estudio de animación Rodríguez Hermanos') throw new Error(`etiqueta ${p.splits[2].label}`);
});

await test('parse_brief entiende dolares, u$s y un solo 100%', async () => {
  const a = await ok('trato_parse_brief', { brief: 'le hice el logo a Kiosco Luz por 800 dólares, 100% para mí, entrego el 20 de diciembre' });
  if (a.price_usdc !== '800') throw new Error(`precio ${a.price_usdc}`);
  if (a.splits.length !== 1 || a.splits[0].pct !== 100) throw new Error(`reparto ${JSON.stringify(a.splits)}`);
  if (a.due !== proximoDia(12, 20)) throw new Error(`fecha ${a.due}`);
  const b = await ok('trato_parse_brief', { brief: 'hice la web para Panadería Sol por u$s 1.200, 70/30 con Juli' });
  if (b.price_usdc !== '1200') throw new Error(`precio ${b.price_usdc}`);
});

await test('parse_brief no inventa lo que falta', async () => {
  const p = await ok('trato_parse_brief', { brief: 'un logo para el kiosco' });
  if (!p.missing.includes('price_usdc')) throw new Error(`missing ${p.missing}`);
});

await test('build_delivery arma el reparto en bps y montos', async () => {
  const d = await ok('trato_build_delivery', {
    brief: BRIEF, title: 'Identidad visual - Café La Casona', price_usdc: '800',
    splits: [{ label: 'owner', pct: 60 }, { label: 'ilustradora', pct: 40 }],
    client: 'Café La Casona', deliverable: 'identidad visual', due: '2026-12-20',
  });
  const total = d.splits.reduce((a, s) => a + s.bps, 0);
  if (total !== 10000) throw new Error(`bps suman ${total}`);
  if (d.splits[0].amount_usdc !== '480' || d.splits[1].amount_usdc !== '320') {
    throw new Error(`montos ${d.splits.map((s) => s.amount_usdc)}`);
  }
  if (d.price_stroops !== '8000000000') throw new Error(`stroops ${d.price_stroops}`);
  if (!/^[0-9a-f]{64}$/.test(d.metadata_hash)) throw new Error('hash con forma rara');
});

await test('build_delivery es deterministico en el hash', async () => {
  const args = {
    brief: BRIEF, title: 'Identidad visual - Café La Casona', price_usdc: '800',
    splits: [{ label: 'owner', pct: 60 }, { label: 'ilustradora', pct: 40 }],
    client: 'Café La Casona', deliverable: 'identidad visual', due: '2026-12-20',
  };
  const a = await ok('trato_build_delivery', args);
  const b = await ok('trato_build_delivery', args);
  if (a.metadata_hash !== b.metadata_hash) throw new Error('el mismo brief dio dos hashes');
  if (a.metadata_json !== b.metadata_json) throw new Error('el metadata no es canonico');
});

await test('build_delivery rechaza un reparto que no suma 100', async () => {
  await fails('trato_build_delivery', {
    brief: BRIEF, title: 'x', price_usdc: '800',
    splits: [{ label: 'owner', pct: 60 }, { label: 'ilustradora', pct: 30 }],
  }, 'suma');
});

await test('build_delivery rechaza partes repetidas', async () => {
  await fails('trato_build_delivery', {
    brief: BRIEF, title: 'x', price_usdc: '800',
    splits: [{ label: 'Ana', pct: 50 }, { label: 'Ana', pct: 50 }],
  }, 'repetida');
});

await test('build_delivery rechaza dos partes con la misma direccion', async () => {
  await fails('trato_build_delivery', {
    brief: BRIEF, title: 'x', price_usdc: '100',
    splits: [
      { label: 'Ana', pct: 50, address: 'GCQGABPJQ6QZ7SSEE46BBFJHZKFRNMMVL7DXONULVW4JF47CKKVVXY57' },
      { label: 'Beto', pct: 50, address: 'GCQGABPJQ6QZ7SSEE46BBFJHZKFRNMMVL7DXONULVW4JF47CKKVVXY57' },
    ],
  }, 'misma direcci[oó]n');
});

await test('build_delivery rechaza precio invalido', async () => {
  await fails('trato_build_delivery', {
    brief: BRIEF, title: 'x', price_usdc: '0',
    splits: [{ label: 'owner', pct: 100 }],
  }, 'Precio');
});

await test('build_delivery avisa cuando falta la direccion', async () => {
  const d = await ok('trato_build_delivery', {
    brief: BRIEF, title: 'Sin direcciones', price_usdc: '100',
    splits: [{ label: 'owner', pct: 50 }, { label: 'alguien-que-no-esta', pct: 50 }],
  });
  if (!d.warnings.some((w) => /cuenta para cobrar/i.test(w))) throw new Error(`warnings ${d.warnings}`);
});

await test('build_delivery avisa si la fecha ya paso', async () => {
  const d = await ok('trato_build_delivery', {
    brief: BRIEF, title: 'Vieja', price_usdc: '100',
    splits: [{ label: 'owner', pct: 100 }], due: '2026-01-05',
  });
  if (!d.warnings.some((w) => /ya pas[oó]/i.test(w))) throw new Error(`warnings ${d.warnings}`);
});

await test('list_drafts devuelve los borradores pendientes', async () => {
  const { drafts } = await ok('trato_list_drafts');
  if (!Array.isArray(drafts) || drafts.length === 0) throw new Error('no hay borradores');
});

await test('create_delivery exige confirm explicito', async () => {
  const { drafts } = await ok('trato_list_drafts');
  await fails('trato_create_delivery', { draft_id: drafts[0].draft_id }, 'confirm');
});

await test('create_delivery rechaza un draft inexistente', async () => {
  await fails('trato_create_delivery', { draft_id: 'dft_noexiste', confirm: true }, 'No existe');
});

const cadena = await cadenaLista();

if (cadena.si) {
  await test('get_delivery lee una entrega del contrato', async () => {
    const d = await ok('trato_get_delivery', { id: 1 });
    if (d.id !== 1) throw new Error(`id ${d.id}`);
    if (!['Created', 'Paid', 'Closed', 'Refunded'].includes(d.status)) throw new Error(`estado ${d.status}`);
    if (d.splits.reduce((a, s) => a + s.bps, 0) !== 10000) throw new Error('splits raros en cadena');
  });

  await test('list_by_owner devuelve ids', async () => {
    const { delivery_ids } = await ok('trato_list_by_owner', {});
    if (!Array.isArray(delivery_ids)) throw new Error('no es un array');
  });
} else {
  skip('get_delivery lee una entrega del contrato', cadena.motivo);
  skip('list_by_owner devuelve ids', cadena.motivo);
}

if (withChain) {
  await test('create_delivery crea la entrega y el hash coincide', async () => {
    const d = await ok('trato_build_delivery', {
      brief: BRIEF, title: 'Prueba automatizada', price_usdc: '1',
      splits: [{ label: 'owner', pct: 100 }],
    });
    const created = await ok('trato_create_delivery', { draft_id: d.draft_id, confirm: true });
    if (!created.delivery_id) throw new Error('sin delivery_id');
    const onchain = await ok('trato_get_delivery', { id: created.delivery_id });
    if (onchain.metadata_hash !== d.metadata_hash) throw new Error('el hash en cadena no coincide');
    console.log(`     entrega #${created.delivery_id} · ${created.explorer}`);
  });
}

console.log(`\n${passed} ok, ${skipped} salteados, ${failures.length} fallidos`);
if (failures.length) {
  for (const f of failures) console.log(`- ${f}`);
  child.kill();
  process.exit(1);
}
child.kill();
