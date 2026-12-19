import * as S from "@stellar/stellar-sdk";
import crypto from "node:crypto";
const A = "GDBP74FVA3QILAIYYPDRTZEHSLWWM5T2EX2T2IXTRRFISA5APJA3HXY4";
const B = "GC4CXDUDBNS26Z3R47CFWII5NVF47CKCVKHDTYFOTKU5VQXAJW66KFO6";
const addr = (p) => S.nativeToScVal(p, { type: "address" });
const split = (p, bps) => S.xdr.ScVal.scvMap([
  new S.xdr.ScMapEntry(S.xdr.ScVal.scvSymbol("collaborator"), addr(p)),
  new S.xdr.ScMapEntry(S.xdr.ScVal.scvSymbol("bps"), S.nativeToScVal(bps, { type: "u32" })),
]);
const one = split(A, 6000);
const args = { addr: addr(A), i128: S.nativeToScVal(12000000000n, { type: "i128" }),
  vec: S.xdr.ScVal.scvVec([split(A, 6000), split(B, 4000)]),
  bytes: S.nativeToScVal(crypto.createHash("sha256").update("x").digest(), { type: "bytes" }),
  map: one };
for (const [k, v] of Object.entries(args)) {
  try { S.xdr.ScVal.toXDR(v); console.log(k, "ok"); } catch (e) { console.log(k, "FALLA", String(e).slice(0, 120)); }
}
