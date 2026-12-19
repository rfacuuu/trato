import { Account, Address, BASE_FEE, Contract, Keypair, Networks, StrKey, TransactionBuilder, nativeToScVal, rpc, scValToNative, xdr } from '@stellar/stellar-sdk';
import config from '../../web/src/lib/testnet.json' with { type: 'json' };

export class DeliveryError extends Error {
  constructor(status, message, hash) {
    super(message);
    this.status = status;
    this.hash = hash;
  }
}

const methodNames = new Set(['create_delivery', 'pay', 'claim', 'close']);

function idArg(id) {
  if (!Number.isSafeInteger(id) || id <= 0) throw new DeliveryError(400, 'Número de entrega inválido.');
  return nativeToScVal(BigInt(id), { type: 'u64' });
}

function asAddress(address) {
  return new Address(address).toScVal();
}

export function createDeliveryOperation(actor, input) {
  const contract = new Contract(config.contractId);
  const { action } = input;
  if (!methodNames.has(action)) throw new DeliveryError(400, 'Acción no permitida.');
  if (action === 'close') return contract.call(action, idArg(input.id));
  if (action === 'pay' || action === 'claim') return contract.call(action, idArg(input.id), asAddress(actor));

  const title = typeof input.title === 'string' ? input.title.normalize('NFC').trim() : '';
  const name = new TextEncoder().encode(title);
  if (!/^[\p{L}\p{N}][\p{L}\p{N} .,'&()\-/]*$/u.test(title) || name.length > 32) {
    throw new DeliveryError(400, 'Usá un título de hasta 32 bytes, sin emojis ni símbolos especiales.');
  }
  if (typeof input.price !== 'string' || !/^\d{1,9}(?:[.,]\d{1,7})?$/.test(input.price)) {
    throw new DeliveryError(400, 'Precio inválido: usá hasta 7 decimales y no uses separador de miles.');
  }
  const [whole, frac = ''] = input.price.replace(',', '.').split('.');
  const price = BigInt(whole) * 10_000_000n + BigInt(frac.padEnd(7, '0'));
  if (price <= 0n) throw new DeliveryError(400, 'El precio debe ser mayor que cero.');
  const splits = input.splits;
  if (!Array.isArray(splits) || splits.length < 1 || splits.length > 10 || splits.some((s) =>
    !s || typeof s.address !== 'string' || !StrKey.isValidEd25519PublicKey(s.address) ||
    !Number.isInteger(s.bps) || s.bps <= 0 || s.bps > 10_000
  ) || new Set(splits.map((s) => s.address)).size !== splits.length || splits.reduce((sum, s) => sum + s.bps, 0) !== 10_000) {
    throw new DeliveryError(400, 'Usá hasta 10 cuentas distintas de Stellar con porcentajes que sumen 100%.');
  }
  const metadata = new Uint8Array(32);
  metadata.set(name);
  return contract.call(action, asAddress(actor), nativeToScVal(price, { type: 'i128' }),
    xdr.ScVal.scvVec(splits.map((s) => xdr.ScVal.scvMap([
      new xdr.ScMapEntry({ key: xdr.ScVal.scvSymbol('bps'), val: nativeToScVal(s.bps, { type: 'u32' }) }),
      new xdr.ScMapEntry({ key: xdr.ScVal.scvSymbol('collaborator'), val: asAddress(s.address) }),
    ]))), xdr.ScVal.scvBytes(metadata));
}

export async function submitDelivery(input, secret, expectedAddress, server = new rpc.Server(config.rpcUrl, { timeout: 10_000 })) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new DeliveryError(400, 'Falta la acción.');
  if (!secret) throw new DeliveryError(503, 'No está configurada la firma de esta cuenta.');
  let signer;
  try { signer = Keypair.fromSecret(secret); } catch { throw new DeliveryError(503, 'La cuenta de firma no está configurada.'); }
  const actor = signer.publicKey();
  if (actor !== expectedAddress) throw new DeliveryError(503, 'La llave de firma no corresponde a esta cuenta.');
  const operation = createDeliveryOperation(actor, input);
  const account = await server.getAccount(actor);
  const txn = new TransactionBuilder(account, { fee: BASE_FEE, networkPassphrase: Networks.TESTNET })
    .addOperation(operation).setTimeout(60).build();
  const sim = await server.simulateTransaction(txn);
  if (!rpc.Api.isSimulationSuccess(sim) || !sim.result) {
    const diag = 'error' in sim ? String(sim.error) : '';
    const code = diag.match(/Error\(Contract, #(\d+)\)/)?.[1];
    const errors = { 4: 'La entrega no existe.', 6: 'El estado actual no permite esa acción.', 7: 'Tu cuenta no está en el reparto.', 8: 'Tu parte ya fue cobrada.', 9: 'Todavía faltan cobros para cerrar.' };
    throw new DeliveryError(409, (code && errors[code]) || 'La red rechazó la preparación. Revisá el estado de la entrega y el saldo en testnet.');
  }
  // No confiar en montos elegidos a partir de datos viejos del navegador. El pago usa el
  // precio exacto leído de la cadena y la confirmación manda esa cantidad en unidades base.
  if (input.action === 'pay') {
    const read = new TransactionBuilder(new Account(actor, '0'), { fee: BASE_FEE, networkPassphrase: Networks.TESTNET })
      .addOperation(new Contract(config.contractId).call('get_delivery', idArg(input.id))).setTimeout(20).build();
    const current = await server.simulateTransaction(read);
    if (!rpc.Api.isSimulationSuccess(current) || !current.result ||
        String(scValToNative(current.result.retval).price) !== input.expectedPrice) {
      throw new DeliveryError(409, 'No pude validar el precio. Actualizá la entrega antes de depositar.');
    }
  }
  if (BigInt(sim.minResourceFee) > 1_000_000n) throw new DeliveryError(409, 'La comisión de testnet supera el tope.');
  const prepared = rpc.assembleTransaction(txn, sim).build();
  prepared.sign(signer);
  const hash = prepared.hash().toString('hex');
  let submitted;
  try { submitted = await server.sendTransaction(prepared); }
  catch { throw new DeliveryError(502, 'No pude confirmar si la red recibió la operación. Revisá este hash antes de reintentar.', hash); }
  if (!['PENDING', 'DUPLICATE'].includes(submitted.status) || submitted.hash !== hash) {
    throw new DeliveryError(409, `La red no aceptó la operación (${submitted.status}).`, hash);
  }
  return { hash };
}
