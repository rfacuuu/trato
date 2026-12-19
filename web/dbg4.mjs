import * as S from "@stellar/stellar-sdk";
const A = "GDBP74FVA3QILAIYYPDRTZEHSLWWM5T2EX2T2IXTRRFISA5APJA3HXY4";
const addr = (p) => S.nativeToScVal(p, { type: "address" });
const k = S.xdr.ScVal.scvSymbol("collaborator");
const v = addr(A);
const tries = {
  plainObj: () => S.xdr.ScVal.scvMap([{ key: k, val: v }]),
  ctorObj: () => S.xdr.ScVal.scvMap([new S.xdr.ScMapEntry({ key: k, val: v })]),
  ctorPos: () => S.xdr.ScVal.scvMap([new S.xdr.ScMapEntry(k, v)]),
};
for (const [name, fn] of Object.entries(tries)) {
  try { const s = fn(); S.xdr.ScVal.toXDR(s); console.log(name, "ok"); } catch (e) { console.log(name, "FALLA", String(e).slice(0, 100)); }
}
