import * as S from "@stellar/stellar-sdk";
import fs from "node:fs";
const srv = new S.rpc.Server("https://soroban-testnet.stellar.org");
const horizon = new S.Horizon.Server("https://horizon-testnet.stellar.org");
const pass = S.Networks.TESTNET;
const log = (...a) => console.log(...a);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const KF = "/tmp/trato-demo-keys.json";
const keys = JSON.parse(fs.readFileSync(KF, "utf8"));
const issuer = S.Keypair.fromSecret(keys.issuer);
const dist = S.Keypair.fromSecret(keys.dist);
const asset = new S.Asset("TST", issuer.publicKey());
const sacId = asset.contractId(pass);
const CID = keys.contract;

async function fund(pub) {
  const r = await fetch(`https://friendbot.stellar.org?addr=${pub}`);
  if (!r.ok) throw new Error("friendbot " + r.status);
  await wait(800);
}
async function classic(kp, ops, label) {
  const acct = await horizon.loadAccount(kp.publicKey());
  let tx = new S.TransactionBuilder(acct, { fee: "100000", networkPassphrase: pass });
  for (const op of ops) tx = tx.addOperation(op);
  tx = tx.setTimeout(60).build();
  tx.sign(kp);
  const r = await horizon.submitTransaction(tx);
  log(label, "OK", r.hash);
  return r.hash;
}
async function soroban(kp, op, label) {
  const acct = await srv.getAccount(kp.publicKey());
  const tx = new S.TransactionBuilder(acct, { fee: "5000000", networkPassphrase: pass })
    .addOperation(op).setTimeout(60).build();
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
  return sent.hash;
}

const contract = new S.Contract(CID);
const addr = (p) => S.nativeToScVal(p, { type: "address" });
const splitVal = (p, bps) => S.xdr.ScVal.scvMap([
  new S.xdr.ScMapEntry({ key: S.xdr.ScVal.scvSymbol("bps"), val: S.nativeToScVal(bps, { type: "u32" }) }),
  new S.xdr.ScMapEntry({ key: S.xdr.ScVal.scvSymbol("collaborator"), val: addr(p) }),
]);
const hashOf = (n) => S.nativeToScVal(crypto.createHash("sha256").update(n).digest(), { type: "bytes" });
import crypto from "node:crypto";

const c1 = S.Keypair.random();
const c2 = S.Keypair.random();
await fund(c1.publicKey());
await fund(c2.publicKey());
await classic(c1, [S.Operation.changeTrust({ asset, limit: "1000000" })], "trustline c1");
await classic(c2, [S.Operation.changeTrust({ asset, limit: "1000000" })], "trustline c2");

const proyectos = [
  { nombre: "Identidad Coyuyo", precio: 1200n * 10000000n, a: c1, b: c2, bpsA: 6000 },
  { nombre: "Landing SaltaDev", precio: 450n * 10000000n, a: c2, b: c1, bpsA: 5000 },
];
const salida = [];
for (const p of proyectos) {
  const id = p === proyectos[0] ? 1n : 2n;
  const A1 = addr(dist.publicKey());
  const A2 = S.nativeToScVal(p.precio, { type: "i128" });
  const A3 = S.xdr.ScVal.scvVec([splitVal(p.a.publicKey(), p.bpsA), splitVal(p.b.publicKey(), 10000 - p.bpsA)]);
  const A4 = hashOf(p.nombre);
  log("args", [A1, A2, A3, A4].map(x => x && x.switch && x.switch().name).join(","), "precio", String(p.precio));
  const h1 = await soroban(dist, contract.call("create_delivery",
    A1, A2, A3, A4), `${p.nombre}: crear`);
  const h2 = await soroban(dist, contract.call("pay", S.nativeToScVal(id, { type: "u64" }), addr(dist.publicKey())), `${p.nombre}: pagar`);
  const h3 = await soroban(p.a, contract.call("claim", S.nativeToScVal(id, { type: "u64" }), addr(p.a.publicKey())), `${p.nombre}: cobrar ${p.a.publicKey().slice(0, 5)}`);
  const h4 = await soroban(p.b, contract.call("claim", S.nativeToScVal(id, { type: "u64" }), addr(p.b.publicKey())), `${p.nombre}: cobrar ${p.b.publicKey().slice(0, 5)}`);
  const h5 = await soroban(dist, contract.call("close", S.nativeToScVal(id, { type: "u64" })), `${p.nombre}: cerrar`);
  salida.push({ proyecto: p.nombre, hashes: [h1, h2, h3, h4, h5] });
}
fs.writeFileSync("/tmp/trato-demo-run.json", JSON.stringify({ contract: CID, sac: sacId, dist: dist.publicKey(), run: salida }, null, 2));
log("LISTO", JSON.stringify(salida));
