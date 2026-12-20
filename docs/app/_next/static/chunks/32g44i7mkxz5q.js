(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,8582,((__turbopack_context__) => {


var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
/**
 * Local preview: renders hand-written OpenUI Lang with the app's library, no model in the loop.
 * It exists so the library can be checked on its own: `npm run dev` and open /preview.
 */ var __TURBOPACK__imported__module__43974__ = __turbopack_context__.i(43974);
var __TURBOPACK__imported__module__50765__ = __turbopack_context__.i(50765);
var __TURBOPACK__imported__module__2567__ = __turbopack_context__.i(2567);
"use client";
;
;
;
;
const live = `root = Sheet("Entrega #1", [money, split, facts, note, acts], "Leída en vivo del contrato de Trato en testnet", "Closed")
money = Money("En custodia", "150.00 USDC", "cobrado entero, 2 personas")
split = Split("Reparto", [s1, s2])
s1 = Share("Diseñadora", "60%", "90.00 USDC")
s2 = Share("Ilustradora", "40%", "60.00 USDC")
facts = Facts("En cadena", [f1, f2, f3, f4])
f1 = Row("Estado", "Closed", "100% cobrado")
f2 = Row("Owner", "GA5FZOIFXWIQJXAZBVHPJGQEZNXEQWIW6DB632RLAMPTBFV3Q6PWOLO3")
f3 = Row("Pagó", "GD2W5EX5RI573NY3WJBDMEMZU7K3VHIYZVR3UE3WOOIQTDADUPHSKGCB")
f4 = Row("Metadata hash", "6a1646a8ba008057e107afd84fa2d1d6fb1c97d3dda60ae3cab3dac34cd5af98")
note = Note("El cliente pagó y las dos personas cobraron su parte. No queda nada en el contrato.", "ok")
acts = Actions([b1, b2])
b1 = Button("Ver el contrato", @OpenUrl("https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E"), "secondary")
b2 = Button("Ajustar el reparto", @ToAssistant("Quiero cambiar el reparto"), "ghost")`;
const draft = `root = Sheet("Identidad visual · Café La Casona", [money, split, terms, call, acts], "Trato en borrador, todavía no está en cadena", "draft")
money = Money("Precio", "800.00 USDC", "2 personas en el reparto")
split = Split("Cómo se divide", [s1, s2])
s1 = Share("Vos", "60%", "480.00 USDC")
s2 = Share("Ilustradora", "40%", "320.00 USDC")
terms = Facts("Términos", [t1, t2])
t1 = Row("Entrega", "2026-12-20", "Fecha del brief")
t2 = Row("Brief", "Logo, paleta y tres piezas para redes")
call = Call("create_delivery", "CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E", ["price: 8000000000", "splits: 6000 / 4000", "metadata_hash: 6a1646a8ba008057e107afd84fa2d1d6fb1c97d3dda60ae3cab3dac34cd5af98"])
acts = Actions([b1, b2])
b1 = Button("Crear el trato", @ToAssistant("Creá el trato en testnet"), "primary")
b2 = Button("Cambiar el reparto", @ToAssistant("Quiero cambiar el reparto"), "secondary")`;
function Preview() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
        className: "app",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("header", {
                className: "topbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                        className: "brand",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__43974__["N"], {
                            height: 19
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                        className: "pill live",
                        children: "preview"
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "transcript",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "turn-agent",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                className: "who",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "dot"
                                    }),
                                    "entrega en vivo"
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__50765__["V"], {
                                response: live,
                                library: __TURBOPACK__imported__module__2567__["f"]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "turn-agent",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                className: "who",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "dot"
                                    }),
                                    "trato en borrador"
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__50765__["V"], {
                                response: draft,
                                library: __TURBOPACK__imported__module__2567__["f"]
                            })
                        ]
                    })
                ]
            })
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    Preview
]);
}),43974,((__turbopack_context__) => {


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
function EnviarIcon({ size = 23 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
                d: "M3.6 12h5.6"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
                d: "M9.2 12L14.4 7h2.2"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
                d: "M14.4 4.4l2.6 2.6-2.6 2.6"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
                d: "M9.2 12l5.2 5h2.2"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
                d: "M14.4 14.4l2.6 2.6-2.6 2.6"
            })
        ]
    });
}
function RecibirIcon({ size = 23 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("circle", {
                cx: "12",
                cy: "12",
                r: "7.4"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
                d: "M8.7 12.2l2.3 2.3 4.3-4.6"
            })
        ]
    });
}
__turbopack_context__.s([
    "H",
    0,
    UsdcMark,
    "N",
    0,
    TratoLockup,
    "Q",
    0,
    EnviarIcon,
    "_",
    0,
    StellarMark,
    "c",
    0,
    RecibirIcon,
    "q",
    0,
    GithubMark
]);
})]);})()