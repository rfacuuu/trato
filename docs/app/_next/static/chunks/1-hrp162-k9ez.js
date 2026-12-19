(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,43974,((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
"use client";
;
/** Logo marks. Official files, unmodified: Stellar and USDC come from their own brand kits. */ const base = ("TURBOPACK compile-time value", "/trato/app") ?? "";
function asset(path) {
    return `${base}${path}`;
}
function TratoLockup({ height = 19 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
        className: "mark trato-lockup",
        src: asset("/brand/trato-lockup-blanco.svg"),
        height: height,
        alt: "Trato"
    });
}
function TratoMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
        className: "mark trato-mark",
        src: asset("/brand/trato-simbolo.svg"),
        width: size,
        height: size,
        alt: ""
    });
}
function StellarMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
        className: "mark",
        src: asset("/brand/stellar.svg"),
        width: size,
        height: size,
        alt: "Stellar"
    });
}
function UsdcMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
        className: "mark",
        src: asset("/brand/usdc.svg"),
        width: size,
        height: size,
        alt: "USDC"
    });
}
function GithubMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
        className: "mark",
        src: asset("/brand/github.svg"),
        width: size,
        height: size,
        alt: "GitHub"
    });
}
__turbopack_context__.s([
    "H",
    0,
    UsdcMark,
    "N",
    0,
    TratoLockup,
    "_",
    0,
    StellarMark,
    "q",
    0,
    GithubMark
]);
})]);