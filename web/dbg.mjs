import * as S from "@stellar/stellar-sdk";
const addr = (p) => S.nativeToScVal(p, { type: "address" });
const A = "GDBP74FVA3QILAIYYPDRTZEHSLWWM5T2EX2T2IXTRRFISA5APJA3HXY4";
const B = "GC4CXDUDBNS26Z3R47CFWII5NVF47CKCVKHDTYFOTKU5VQXAJW66KFO6";
const split = (p, bps) => S.xdr.ScVal.scvMap([
  new S.xdr.ScMapEntry(S.xdr.ScVal.scvSymbol("collaborator"), addr(p)),
  new S.xdr.ScMapEntry(S.xdr.ScVal.scvSymbol("bps"), S.nativeToScVal(bps, { type: "u32" })),
]);
console.log("addr ok", addr(A).switch().name);
const s1 = split(A, 6000);
console.log("split ok", s1.switch().name);
const vec = S.xdr.ScVal.scvVec([s1, split(B, 4000)]);
console.log("vec ok", vec.switch().name);
const price = S.nativeToScVal(12000000000n, { type: "i128" });
console.log("price ok", price.switch().name);
const hash = S.nativeToScVal(Buffer.alloc(32, 1), { type: "bytes" });
console.log("hash ok", hash.switch().name);

import crypto from "node:crypto";
const CID = "CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E";
const contract = new S.Contract(CID);
const args = [
  addr(A),
  S.nativeToScVal(12000000000n, { type: "i128" }),
  vec,
  S.nativeToScVal(crypto.createHash("sha256").update("x").digest(), { type: "bytes" }),
];
console.log("args", args.map(a => a && a.switch && a.switch().name));
const op = contract.call("create_delivery", ...args);
const inner = op.func().invokeContract().args();
console.log("inner", inner.map(a => a && a.switch && a.switch().name));
