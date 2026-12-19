import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from './src/index.js';
import { claveValida, enCurso, guardarResultado, leerIdempotencia, marcarEnCurso, olvidar, yaResuelta } from './src/idempotency.js';
import { agregarWebhook, avisar, leerWebhooks, quitarWebhook, urlValida } from './src/webhooks.js';
import { cotizacionArs } from './src/rates.js';

class KVMemoria {
  constructor() {
    this.mapa = new Map();
  }
  async get(k) {
    const fila = this.mapa.get(k);
    if (!fila) return null;
    if (fila.expira && Date.now() > fila.expira) {
      this.mapa.delete(k);
      return null;
    }
    return fila.valor;
  }
  async put(k, valor, opciones) {
    this.mapa.set(k, { valor, expira: opciones?.expirationTtl ? Date.now() + opciones.expirationTtl * 1000 : 0 });
  }
  async delete(k) {
    this.mapa.delete(k);
  }
}

const env = () => ({
  DEMO: new KVMemoria(),
  TRATO_SESSION_KEY: 'clave-de-prueba-para-firmar-sesiones',
  TRATO_USER_MIA: 'facu',
  TRATO_PASS_MIA: 'clave-mia',
  TRATO_USER_DEMO: 'jurado',
  TRATO_PASS_DEMO: 'clave-demo',
  ALLOWED_ORIGINS: 'https://rfacuuu.github.io',
});

async function token(envBase) {
  const r = await worker.fetch(
    new Request('https://trato.example/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://rfacuuu.github.io', 'CF-Connecting-IP': '9.9.9.1' },
      body: JSON.stringify({ usuario: 'facu', clave: 'clave-mia' }),
    }),
    envBase,
  );
  assert.equal(r.status, 200);
  return (await r.json()).token;
}

test('idempotencia: una clave guarda el hash y el reintento lo devuelve', async () => {
  const e = env();
  assert.equal(claveValida('abc'), false, 'las claves cortas no sirven');
  assert.equal(claveValida('claim-17-abcdef'), true);
  await marcarEnCurso(e, 'mia', 'claim-17-abcdef', 'claim');
  assert.equal(enCurso(await leerIdempotencia(e, 'mia', 'claim-17-abcdef')), true);
  await guardarResultado(e, 'mia', 'claim-17-abcdef', { hash: 'a'.repeat(64) });
  const guardado = await leerIdempotencia(e, 'mia', 'claim-17-abcdef');
  assert.equal(yaResuelta(guardado), true);
  assert.equal(guardado.hash, 'a'.repeat(64));
  assert.equal(enCurso(guardado), false);
  await olvidar(e, 'mia', 'claim-17-abcdef');
  assert.equal(await leerIdempotencia(e, 'mia', 'claim-17-abcdef'), null);
});

test('idempotencia: cada cuenta tiene sus claves', async () => {
  const e = env();
  await guardarResultado(e, 'mia', 'pay-17-abcdef', { hash: 'b'.repeat(64) });
  assert.equal(await leerIdempotencia(e, 'demo', 'pay-17-abcdef'), null);
  assert.equal((await leerIdempotencia(e, 'mia', 'pay-17-abcdef')).hash, 'b'.repeat(64));
});

test('webhooks: solo https público, hasta cinco, y se pueden sacar', async () => {
  const e = env();
  for (const mala of ['http://ejemplo.com/hook', 'https://localhost/hook', 'https://127.0.0.1/hook', 'ftp://ejemplo.com', 'no-es-url']) {
    assert.equal(urlValida(mala), false, mala);
  }
  assert.equal(urlValida('https://estudio.example/webhooks/trato'), true);
  let lista = await agregarWebhook(e, 'mia', 'https://estudio.example/a');
  lista = await agregarWebhook(e, 'mia', 'https://estudio.example/a');
  assert.deepEqual(lista, ['https://estudio.example/a'], 'no se duplica');
  for (let i = 0; i < 4; i += 1) await agregarWebhook(e, 'mia', `https://estudio.example/${i}`);
  await assert.rejects(() => agregarWebhook(e, 'mia', 'https://estudio.example/sexto'), /Máximo 5/);
  assert.deepEqual(await quitarWebhook(e, 'mia', 'https://estudio.example/a'), ['https://estudio.example/0', 'https://estudio.example/1', 'https://estudio.example/2', 'https://estudio.example/3']);
  assert.deepEqual(await leerWebhooks(e, 'demo'), []);
});

test('webhooks: el aviso sale firmado y un webhook caído no rompe nada', async () => {
  const e = env();
  await agregarWebhook(e, 'mia', 'https://estudio.example/hook');
  const llamadas = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    llamadas.push({ url: String(url), init });
    return new Response('ok', { status: 200 });
  };
  try {
    const resultado = await avisar(e, ['mia', 'demo'], { evento: 'cobro', entrega: 7, monto: '1000000', hash: 'c'.repeat(64), cuando: '2026-12-19T20:00:00.000Z' });
    assert.equal(resultado.length, 1, 'solo la cuenta con webhook recibe');
    assert.equal(llamadas.length, 1);
    assert.match(llamadas[0].init.headers['X-Trato-Signature'], /^sha256=[0-9a-f]{64}$/);
    assert.equal(llamadas[0].init.headers['X-Trato-Event'], 'cobro');
    assert.equal(JSON.parse(llamadas[0].init.body).entrega, 7);
    globalThis.fetch = async () => {
      throw new Error('sin red');
    };
    const caido = await avisar(e, ['mia'], { evento: 'cierre', entrega: 7 });
    assert.equal(caido[0].estado, 0, 'un destino caído se registra y no lanza');
  } finally {
    globalThis.fetch = original;
  }
});

test('cotización: usa la red, después el cache, y si la red falla devuelve el cache marcado viejo', async () => {
  const e = env();
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ compra: 1400, venta: 1450, fechaActualizacion: '2026-12-19T19:00:00.000Z' }), { status: 200 });
  try {
    const primera = await cotizacionArs(e);
    assert.equal(primera.ars, 1450);
    assert.equal(primera.origen, 'red');
    const segunda = await cotizacionArs(e);
    assert.equal(segunda.origen, 'cache');
    globalThis.fetch = async () => {
      throw new Error('dolarapi caído');
    };
    await e.DEMO.put('RATE:ars', JSON.stringify({ ...primera, at: Date.now() - 3600_000 }));
    const tercera = await cotizacionArs(e);
    assert.equal(tercera.ars, 1450);
    assert.equal(tercera.vieja, true);
  } finally {
    globalThis.fetch = original;
  }
});

test('API: sin token no se crea ni se lee nada', async () => {
  const e = env();
  const leer = await worker.fetch(new Request('https://trato.example/api/deliveries'), e);
  assert.equal(leer.status, 401);
  const crear = await worker.fetch(
    new Request('https://trato.example/api/deliveries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }),
    e,
  );
  assert.equal(crear.status, 401);
});

test('API: con token, una entrega mal armada se rechaza antes de tocar la red', async () => {
  const e = env();
  const t = await token(e);
  const r = await worker.fetch(
    new Request('https://trato.example/api/deliveries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` },
      body: JSON.stringify({ title: 'Prueba', price: 'gratis', splits: [] }),
    }),
    e,
  );
  assert.equal(r.status, 400);
  const cuerpo = await r.json();
  assert.match(cuerpo.error.message, /Precio inválido|cuentas distintas/);
});

test('API de webhooks: alta, listado y ping firmado', async () => {
  const e = env();
  const t = await token(e);
  const alta = await worker.fetch(
    new Request('https://trato.example/api/webhooks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` },
      body: JSON.stringify({ url: 'https://estudio.example/trato' }),
    }),
    e,
  );
  assert.equal(alta.status, 200);
  assert.deepEqual((await alta.json()).webhooks, ['https://estudio.example/trato']);
  const original = globalThis.fetch;
  const llamadas = [];
  globalThis.fetch = async (url, init) => {
    llamadas.push({ url: String(url), init });
    return new Response('ok', { status: 200 });
  };
  try {
    const ping = await worker.fetch(
      new Request('https://trato.example/api/webhooks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` },
        body: JSON.stringify({ url: 'https://estudio.example/trato', ping: true }),
      }),
      e,
    );
    assert.equal(ping.status, 200);
    assert.equal((await ping.json()).ping.estado, 200);
    assert.equal(llamadas[0].url, 'https://estudio.example/trato');
    assert.equal(llamadas[0].init.headers['X-Trato-Event'], 'ping');
  } finally {
    globalThis.fetch = original;
  }
  const listado = await worker.fetch(
    new Request('https://trato.example/api/webhooks', { headers: { Authorization: `Bearer ${t}` } }),
    e,
  );
  assert.deepEqual((await listado.json()).webhooks, ['https://estudio.example/trato']);
});

test('operación repetida: la clave se libera si no se llegó a firmar nada', async () => {
  const e = env();
  const t = await token(e);
  const r = await worker.fetch(
    new Request('https://trato.example/delivery/transaction', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}`, 'Idempotency-Key': 'claim-999999-abcdef' },
      body: JSON.stringify({ action: 'claim', id: 999999 }),
    }),
    e,
  );
  assert.equal(r.status, 503, 'sin llave configurada no se firma');
  assert.equal(await leerIdempotencia(e, 'mia', 'claim-999999-abcdef'), null, 'un fallo sin hash libera la clave');
});

test('antes de firmar se mira el estado: una entrega que no existe no gasta una firma', async () => {
  const { submitDelivery } = await import('./src/delivery.js');
  const { Keypair } = await import('@stellar/stellar-sdk');
  const par = Keypair.random();
  await assert.rejects(
    () => submitDelivery({ action: 'claim', id: 999999 }, par.secret(), par.publicKey()),
    (error) => error.status === 404 && /no existe/.test(error.message),
  );
});
