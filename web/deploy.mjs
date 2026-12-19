import * as S from "@stellar/stellar-sdk";
import crypto from "node:crypto";
const srv = new S.rpc.Server("https://soroban-testnet.stellar.org");
const horizon = new S.Horizon.Server("https://horizon-testnet.stellar.org");
const pass = S.Networks.TESTNET;
const CID = "CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV";
const log = (...a) => console.log(...a);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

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
  let tx = new S.TransactionBuilder(acct, { fee: "5000000", networkPassphrase: pass })
    .addOperation(op).setTimeout(60).build();
  const prepared = await srv.prepareTransaction(tx);
  prepared.sign(kp);
  const sent = await srv.sendTransaction(prepared);
  if (sent.status !== "PENDING") log(label, "SEND", JSON.stringify(sent).slice(0, 600));
  let got = sent;
  for (let i = 0; i < 45 && got.status !== "SUCCESS" && got.status !== "FAILED"; i++) {
    await wait(1000);
    try { got = await srv.getTransaction(sent.hash); } catch { /* NOT_FOUND mientras entra */ }
  }
  if (got.status !== "SUCCESS") throw new Error(label + " " + JSON.stringify(got).slice(0, 400));
  log(label, "OK", sent.hash);
  return { hash: sent.hash, value: got.returnValue };
}

// 1) token propio (se reusa si ya existe)
import fs from "node:fs";
const KF = "/tmp/trato-demo-keys.json";
let keys = null;
try { keys = JSON.parse(fs.readFileSync(KF, "utf8")); } catch {}
const issuer = keys ? S.Keypair.fromSecret(keys.issuer) : S.Keypair.random();
const dist = keys ? S.Keypair.fromSecret(keys.dist) : S.Keypair.random();
if (!keys) { fs.writeFileSync(KF, JSON.stringify({ issuer: issuer.secret(), dist: dist.secret() })); }
if (!keys) { await fund(issuer.publicKey()); await fund(dist.publicKey()); }
const asset = new S.Asset("TST", issuer.publicKey());
const sacId = asset.contractId(pass);
log("ISSUER", issuer.publicKey());
log("DIST", dist.publicKey());
log("SAC", sacId);
if (!keys) {
  await classic(dist, [S.Operation.changeTrust({ asset, limit: "1000000" })], "trustline");
  await classic(issuer, [S.Operation.payment({ destination: dist.publicKey(), asset, amount: "50000" })], "emision");
}

// 2) instancia del contrato desde el wasm que ya está en la red
const key = S.xdr.LedgerKey.contractData(new S.xdr.LedgerKeyContractData({
  contract: new S.Address(CID).toScAddress(),
  key: S.xdr.ScVal.scvLedgerKeyContractInstance(),
  durability: S.xdr.ContractDataDurability.persistent(),
}));
const entries = await srv.getLedgerEntries(key);
const inst = entries.entries[0].val.contractData().val().instance();
const wasmHash = inst.executable().wasmHash();
log("wasm hash", Buffer.from(wasmHash).toString("hex"));

const salt = crypto.randomBytes(32);
const createFn = S.xdr.HostFunction.hostFunctionTypeCreateContractV2(
  new S.xdr.CreateContractArgsV2({
    contractIdPreimage: S.xdr.ContractIdPreimage.contractIdPreimageFromAddress(
      new S.xdr.ContractIdPreimageFromAddress({
        address: new S.Address(dist.publicKey()).toScAddress(),
        salt,
      })
    ),
    executable: S.xdr.ContractExecutable.contractExecutableWasm(wasmHash),
    constructorArgs: [S.nativeToScVal(sacId, { type: "address" })],
  })
);
const created = await soroban(dist, S.Operation.invokeHostFunction({ func: createFn, auth: [] }), "create_contract");
const newId = S.scValToNative(created.value);
log("CONTRATO NUEVO", newId);
