import * as S from "@stellar/stellar-sdk";
import crypto from "node:crypto";
import fs from "node:fs";
const srv = new S.rpc.Server("https://soroban-testnet.stellar.org");
const horizon = new S.Horizon.Server("https://horizon-testnet.stellar.org");
const pass = S.Networks.TESTNET;
const log = (...a) => console.log(...a);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const keys = JSON.parse(fs.readFileSync("/tmp/trato-demo-keys.json", "utf8"));
const issuer = S.Keypair.fromSecret(keys.issuer);
const dist = S.Keypair.fromSecret(keys.dist);
const asset = new S.Asset("TST", issuer.publicKey());
const sacId = asset.contractId(pass);
const CID = keys.contract;
const contract = new S.Contract(CID);
const addr = (p) => S.nativeToScVal(p, { type: "address" });
const split = (p, bps) => S.xdr.ScVal.scvMap([
  new S.xdr.ScMapEntry({ key: S.xdr.ScVal.scvSymbol("bps"), val: S.nativeToScVal(bps, { type: "u32" }) }),
  new S.xdr.ScMapEntry({ key: S.xdr.ScVal.scvSymbol("collaborator"), val: addr(p) }),
]);

async function soroban(kp, op, label) {
  const acct = await srv.getAccount(kp.publicKey());
  const tx = new S.TransactionBuilder(acct, { fee: "6000000", networkPassphrase: pass }).addOperation(op).setTimeout(60).build();
  const prepared = await srv.prepareTransaction(tx);
  prepared.sign(kp);
  const sent = await srv.sendTransaction(prepared);
  let got = sent;
  for (let i = 0; i < 45 && got.status !== "SUCCESS" && got.status !== "FAILED"; i++) {
    await wait(1000);
    try { got = await srv.getTransaction(sent.hash); } catch { /* todavía no entró */ }
  }
  if (got.status !== "SUCCESS") throw new Error(label + " " + JSON.stringify(got).slice(0, 300));
  log(label, "OK", sent.hash);
  return { hash: sent.hash, value: got.returnValue };
}
async function classic(kp, ops, label) {
  const acct = await horizon.loadAccount(kp.publicKey());
  let tx = new S.TransactionBuilder(acct, { fee: "100000", networkPassphrase: pass });
  for (const op of ops) tx = tx.addOperation(op);
  tx = tx.setTimeout(60).build(); tx.sign(kp);
  const r = await horizon.submitTransaction(tx);
  log(label, "OK", r.hash); return r.hash;
}

// 1) desplegar la SAC del token si no existe
try {
  const hostFn = S.xdr.HostFunction.hostFunctionTypeCreateContract(new S.xdr.CreateContractArgs({
    contractIdPreimage: S.xdr.ContractIdPreimage.contractIdPreimageFromAsset(asset.toXDRObject()),
    executable: S.xdr.ContractExecutable.contractExecutableStellarAsset(),
  }));
  await soroban(dist, S.Operation.invokeHostFunction({ func: hostFn, auth: [] }), "deploy SAC");
} catch (e) {
  log("SAC ya estaba o falló:", String(e).slice(0, 120));
}

// 2) dos proyectos de punta a punta
const c1 = S.Keypair.random(), c2 = S.Keypair.random();
for (const kp of [c1, c2]) {
  const r = await fetch(`https://friendbot.stellar.org?addr=${kp.publicKey()}`);
  if (!r.ok) throw new Error("friendbot " + r.status);
  await wait(700);
  await classic(kp, [S.Operation.changeTrust({ asset, limit: "1000000" })], "trustline " + kp.publicKey().slice(0, 5));
}

const proyectos = [
  { nombre: "Identidad Coyuyo", precio: 1200n * 10000000n, a: c1, b: c2, bpsA: 6000 },
  { nombre: "Landing SaltaDev", precio: 450n * 10000000n, a: c2, b: c1, bpsA: 5000 },
];
const salida = [];
for (const p of proyectos) {
  const creada = await soroban(dist, contract.call("create_delivery",
    addr(dist.publicKey()), S.nativeToScVal(p.precio, { type: "i128" }),
    S.xdr.ScVal.scvVec([split(p.a.publicKey(), p.bpsA), split(p.b.publicKey(), 10000 - p.bpsA)]),
    S.nativeToScVal(crypto.createHash("sha256").update(p.nombre).digest(), { type: "bytes" })), `${p.nombre}: crear`);
  const id = S.scValToNative(creada.value);
  const pagada = await soroban(dist, contract.call("pay", S.nativeToScVal(id, { type: "u64" }), addr(dist.publicKey())), `${p.nombre}: pagar`);
  const c1h = await soroban(p.a, contract.call("claim", S.nativeToScVal(id, { type: "u64" }), addr(p.a.publicKey())), `${p.nombre}: cobrar A`);
  const c2h = await soroban(p.b, contract.call("claim", S.nativeToScVal(id, { type: "u64" }), addr(p.b.publicKey())), `${p.nombre}: cobrar B`);
  const cerrada = await soroban(dist, contract.call("close", S.nativeToScVal(id, { type: "u64" })), `${p.nombre}: cerrar`);
  salida.push({ proyecto: p.nombre, id: Number(id), hashes: { crear: creada.hash, pagar: pagada.hash, cobrarA: c1h.hash, cobrarB: c2h.hash, cerrar: cerrada.hash } });
}
fs.writeFileSync("/tmp/trato-demo-run.json", JSON.stringify({ contract: CID, sac: sacId, dist: dist.publicKey(), salida }, null, 2));
log("LISTO", JSON.stringify(salida));
