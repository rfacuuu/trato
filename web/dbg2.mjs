import * as S from "@stellar/stellar-sdk";
import crypto from "node:crypto";
const CID = "CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E";
const A = "GDBP74FVA3QILAIYYPDRTZEHSLWWM5T2EX2T2IXTRRFISA5APJA3HXY4";
const B = "GC4CXDUDBNS26Z3R47CFWII5NVF47CKCVKHDTYFOTKU5VQXAJW66KFO6";
const addr = (p) => S.nativeToScVal(p, { type: "address" });
const split = (p, bps) => S.xdr.ScVal.scvMap([
  new S.xdr.ScMapEntry(S.xdr.ScVal.scvSymbol("collaborator"), addr(p)),
  new S.xdr.ScMapEntry(S.xdr.ScVal.scvSymbol("bps"), S.nativeToScVal(bps, { type: "u32" })),
]);
const args = [addr(A), S.nativeToScVal(12000000000n, { type: "i128" }),
  S.xdr.ScVal.scvVec([split(A, 6000), split(B, 4000)]),
  S.nativeToScVal(crypto.createHash("sha256").update("x").digest(), { type: "bytes" })];
try {
  const op1 = S.Operation.invokeContractFunction({ contract: CID, function: "create_delivery", args });
  const x = S.xdr.Operation.toXDR(op1);
  console.log("op1 XDR ok", x.length);
} catch (e) { console.log("op1 falla", String(e).slice(0, 200)); }
try {
  const c = new S.Contract(CID);
  const op2 = c.call("create_delivery", ...args);
  const x2 = S.xdr.Operation.toXDR(op2);
  console.log("op2 XDR ok", x2.length);
} catch (e) { console.log("op2 falla", String(e).slice(0, 200)); }
