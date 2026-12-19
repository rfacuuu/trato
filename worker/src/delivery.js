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

function servidor(timeout = 10_000) {
  return new rpc.Server(config.rpcUrl, { timeout });
}

function cuentaLectora() {
  return new Account(config.readSource, '0');
}

function estadoDe(raw) {
  return Array.isArray(raw?.status) ? String(raw.status[0]) : String(raw?.status ?? '');
}

function bytesDe(bytes) {
  if (!bytes) return [];
  const crudo = bytes?.data ?? bytes;
  if (Array.isArray(crudo)) return crudo;
  if (crudo instanceof Uint8Array) return Array.from(crudo);
  return [];
}

function textoDeBytes(bytes) {
  const datos = bytesDe(bytes);
  if (!datos.length) return '';
  let fin = datos.length;
  while (fin > 0 && datos[fin - 1] === 0) fin -= 1;
  if (!fin) return '';
  try {
    const texto = new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(datos.slice(0, fin))).trim();
    return /^[\p{L}\p{N}][\p{L}\p{N} .,'&()\-/]*$/u.test(texto) ? texto : '';
  } catch {
    return '';
  }
}

function hexDe(bytes) {
  return bytesDe(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Una entrega cruda, tal como la devuelve el contrato. Solo lectura. */
export async function readDelivery(id, server = servidor()) {
  const tx = new TransactionBuilder(cuentaLectora(), { fee: BASE_FEE, networkPassphrase: Networks.TESTNET })
    .addOperation(new Contract(config.contractId).call('get_delivery', idArg(id)))
    .setTimeout(20)
    .build();
  const sim = await server.simulateTransaction(tx);
  if (!rpc.Api.isSimulationSuccess(sim) || !sim.result) throw new DeliveryError(404, 'La entrega no existe.');
  return scValToNative(sim.result.retval);
}

/** La misma entrega en un objeto chico, listo para JSON y para un webhook. */
export async function readDeliveryView(id, server = servidor()) {
  const raw = await readDelivery(id, server);
  const price = BigInt(String(raw.price ?? 0));
  return {
    id: Number(raw.id ?? id),
    status: estadoDe(raw),
    price: String(price),
    paidOut: String(raw.paid_out ?? 0),
    claimedBps: Number(raw.claimed_bps ?? 0),
    claimedCount: Number(raw.claimed_count ?? 0),
    owner: String(raw.owner ?? ''),
    payer: raw.payer ? String(raw.payer) : null,
    splits: ((raw.splits ?? [])).map((s) => ({ collaborator: String(s.collaborator), bps: Number(s.bps) })),
    metadata: textoDeBytes(raw.metadata_hash),
    metadataHash: hexDe(raw.metadata_hash),
    createdAt: Number(raw.created_at ?? 0),
    paidAt: Number(raw.paid_at ?? 0),
    closedAt: Number(raw.closed_at ?? 0),
  };
}

export async function listBy(owner, server = servidor()) {
  const tx = new TransactionBuilder(cuentaLectora(), { fee: BASE_FEE, networkPassphrase: Networks.TESTNET })
    .addOperation(new Contract(config.contractId).call('list_by', asAddress(owner)))
    .setTimeout(20)
    .build();
  const sim = await server.simulateTransaction(tx);
  if (!rpc.Api.isSimulationSuccess(sim) || !sim.result) throw new DeliveryError(502, 'No pude leer la lista en Stellar testnet.');
  return (scValToNative(sim.result.retval) ?? []).map(Number).filter(Number.isSafeInteger);
}

/** Las últimas entregas de una cuenta, leídas de la cadena. Sin índice propio: el contrato manda. */
export async function listDeliveries(owner, limite = 20) {
  const server = servidor(12_000);
  const ids = (await listBy(owner, server)).slice(-limite).reverse();
  const salida = [];
  for (let i = 0; i < ids.length; i += 4) {
    const lote = await Promise.allSettled(ids.slice(i, i + 4).map((id) => readDeliveryView(id, server)));
    for (const r of lote) if (r.status === 'fulfilled') salida.push(r.value);
  }
  return salida;
}

/** Si una cuenta ya cobró su parte de una entrega. Lee la entrada `Claimed` del contrato. */
export async function claimedBy(id, address, server = servidor(12_000)) {
  const key = xdr.LedgerKey.contractData(new xdr.LedgerKeyContractData({
    contract: new Address(config.contractId).toScAddress(),
    key: xdr.ScVal.scvVec([
      xdr.ScVal.scvSymbol('Claimed'),
      nativeToScVal(BigInt(id), { type: 'u64' }),
      asAddress(address),
    ]),
    durability: xdr.ContractDataDurability.persistent(),
  }));
  return (await server.getLedgerEntries(key)).entries.length > 0;
}

/** Espera a que una transacción ya enviada quede en un ledger. Devuelve el valor de retorno. */
export async function waitForTransaction(hash, server = servidor(10_000), ms = 25_000) {
  const desde = Date.now();
  while (Date.now() - desde < ms) {
    try {
      const tx = await server.getTransaction(hash);
      if (tx.status === 'SUCCESS') return { status: 'SUCCESS', value: tx.returnValue ? scValToNative(tx.returnValue) : undefined };
      if (tx.status === 'FAILED') return { status: 'FAILED' };
    } catch {
      /* todavía no está: seguimos esperando */
    }
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }
  return { status: 'PENDING' };
}


/**
 * Las reglas de forma de una operación, sin cuenta ni red. Se validan antes de mirar la llave:
 * un pedido mal armado tiene que recibir 400 aunque el worker esté sin secreto.
 */
export function validarEntrada(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new DeliveryError(400, 'Falta la acción.');
  const { action } = input;
  if (!methodNames.has(action)) throw new DeliveryError(400, 'Acción no permitida.');
  if (action === 'pay' || action === 'claim' || action === 'close') {
    idArg(input.id);
    return;
  }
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

export async function submitDelivery(input, secret, expectedAddress, server = servidor()) {
  validarEntrada(input);
  if (!secret) throw new DeliveryError(503, 'No está configurada la firma de esta cuenta.');
  let signer;
  try { signer = Keypair.fromSecret(secret); } catch { throw new DeliveryError(503, 'La cuenta de firma no está configurada.'); }
  const actor = signer.publicKey();
  if (actor !== expectedAddress) throw new DeliveryError(503, 'La llave de firma no corresponde a esta cuenta.');

  // Antes de firmar, el estado real de la entrega. Un reintento después de un corte no tiene que
  // terminar en un error opaco del contrato: se dice qué pasó y no se gasta una firma.
  if (input.action === 'pay' || input.action === 'claim') {
    const actual = await readDeliveryView(input.id, server);
    if (input.action === 'pay' && actual.status !== 'Created') {
      throw new DeliveryError(409, actual.status === 'Paid' || actual.status === 'Closed'
        ? 'Esta entrega ya está depositada.'
        : 'Esta entrega no se puede depositar en su estado actual.');
    }
    if (input.action === 'claim') {
      if (actual.status !== 'Paid') throw new DeliveryError(409, 'Esta entrega no está depositada, así que todavía no se puede cobrar.');
      if (await claimedBy(input.id, actor, server)) throw new DeliveryError(409, 'Tu parte ya fue cobrada.');
    }
  }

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
