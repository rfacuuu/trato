import * as S from "@stellar/stellar-sdk";
import crypto from "node:crypto";
import fs from "node:fs";
const srv = new S.rpc.Server("https://soroban-testnet.stellar.org");
const keys = JSON.parse(fs.readFileSync("/tmp/trato-demo-keys.json", "utf8"));
const dist = S.Keypair.fromSecret(keys.dist);
const CID = keys.contract;
const contract = new S.Contract(CID);
const addr = (p) => S.nativeToScVal(p, { type: "address" });
const split = (p, bps) => S.xdr.ScVal.scvMap([
  new S.xdr.ScMapEntry({ key: S.xdr.ScVal.scvSymbol("collaborator"), val: addr(p) }),
  new S.xdr.ScMapEntry({ key: S.xdr.ScVal.scvSymbol("bps"), val: S.nativeToScVal(bps, { type: "u32" }) }),
]);
async function sim(op, label) {
  const acct = await srv.getAccount(dist.publicKey());
  const tx = new S.TransactionBuilder(acct, { fee: "3000000", networkPassphrase: S.Networks.TESTNET })
    .addOperation(op).setTimeout(30).build();
  const r = await srv.simulateTransaction(tx);
  console.log(label, r.error ? "ERROR " + JSON.stringify(r.error).slice(0, 200) : "ok " + JSON.stringify(S.scValToNative(r.result.retval)).slice(0, 120));
  if (r.error && r.diagnosticEvents) {
    for (const e of r.diagnosticEvents.slice(0, 6)) console.log("  ev", JSON.stringify(e).slice(0, 260));
  }
}
await sim(contract.call("get_delivery", S.nativeToScVal(1n, { type: "u64" })), "get_delivery(1)");
await sim(contract.call("token"), "token()");
await sim(contract.call("create_delivery", addr(dist.publicKey()), S.nativeToScVal(12000000000n, { type: "i128" }),
  S.xdr.ScVal.scvVec([split(dist.publicKey(), 6000), split(dist.publicKey(), 4000)]),
  S.nativeToScVal(crypto.createHash("sha256").update("x").digest(), { type: "bytes" })), "create_delivery");
