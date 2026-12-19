import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Address, Keypair, scValToNative } from '@stellar/stellar-sdk';
import worker from './src/index.js';
import { createDeliveryOperation, DeliveryError, submitDelivery } from './src/delivery.js';
import config from '../web/src/lib/testnet.json' with { type: 'json' };

const owner = Keypair.random();
const payer = Keypair.random();
const operationArgs = (op) => op.func.invokeContract().args().map(scValToNative);

test('writes target only Trato, take their actor from the signing account, and preserve stroops', () => {
  const create = createDeliveryOperation(owner.publicKey(), {
    action: 'create_delivery', title: 'Prueba Trato', price: '0,01',
    splits: [{ address: owner.publicKey(), bps: 6000 }, { address: payer.publicKey(), bps: 4000 }],
  }).body().invokeHostFunctionOp();
  assert.equal(create.hostFunction().invokeContract().functionName().toString(), 'create_delivery');
  assert.equal(Address.fromScAddress(create.hostFunction().invokeContract().contractAddress()).toString(), config.contractId);
  const [actor, price, splits, metadata] = operationArgs({ func: create.hostFunction() });
  assert.equal(actor, owner.publicKey());
  assert.equal(price, 100000n);
  assert.deepEqual(splits, [{ bps: 6000, collaborator: owner.publicKey() }, { bps: 4000, collaborator: payer.publicKey() }]);
  assert.equal(metadata.length, 32);
  for (const action of ['pay', 'claim', 'close']) {
    const op = createDeliveryOperation(payer.publicKey(), { action, id: 17, payer: owner.publicKey(), collaborator: owner.publicKey() }).body().invokeHostFunctionOp();
    assert.equal(op.hostFunction().invokeContract().functionName().toString(), action);
    assert.deepEqual(operationArgs({ func: op.hostFunction() }), action === 'close' ? [17n] : [17n, payer.publicKey()]);
  }
});

test('rejects unsupported actions, duplicate splits, out-of-range IDs and wrong signer', async () => {
  assert.throws(() => createDeliveryOperation(owner.publicKey(), { action: 'transfer', id: 1 }), DeliveryError);
  assert.throws(() => createDeliveryOperation(owner.publicKey(), { action: 'pay', id: Number.MAX_SAFE_INTEGER + 1 }), DeliveryError);
  assert.throws(() => createDeliveryOperation(owner.publicKey(), { action: 'create_delivery', title: 'Prueba', price: '0,01', splits: [{address: owner.publicKey(), bps: 5000}, {address: owner.publicKey(), bps: 5000}] }), DeliveryError);
  await assert.rejects(submitDelivery({ action: 'pay', id: 17 }, owner.secret(), config.accounts.demo), /no corresponde/);
});

test('explicitly rejects missing session, closed jury access and absent on-chain signer', async () => {
  const env = { TRATO_SESSION_KEY: crypto.randomUUID(), TRATO_USER_DEMO: 'local-test', TRATO_PASS_DEMO: crypto.randomUUID(), DEMO: { get: async () => '1' } };
  const uri = 'https://worker.test';
  function call(path, body, token) {
    return worker.fetch(new Request(uri + path, { method: 'POST', headers: { 'Content-Type':'application/json', ...(token ? { Authorization:`Bearer ${token}` } : {}) }, body:JSON.stringify(body) }), env);
  }
  assert.equal((await call('/delivery/transaction', { action:'pay', id:17 })).status, 401);
  const login = await call('/login', { usuario:env.TRATO_USER_DEMO, clave:env.TRATO_PASS_DEMO });
  assert.equal(login.status, 200);
  const {token} = await login.json();
  assert.equal((await call('/delivery/transaction', { action:'claim', id:17 }, token)).status, 503);
  env.DEMO.get = async () => null;
  assert.equal((await call('/delivery/transaction', { action:'claim', id:17 }, token)).status, 403);
});
