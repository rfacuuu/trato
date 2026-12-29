(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,17685,((__turbopack_context__) => {


var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
/**
 * La constancia pública de una cuenta: lo que un cliente puede leer antes de pagarle a alguien.
 * Sale de la cadena (list_by + get_delivery), no de un índice nuestro, así que la misma consulta
 * la puede repetir cualquiera con la dirección y sin entrar a Trato.
 */ var __TURBOPACK__imported__module__22016__ = __turbopack_context__.i(22016);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__73761__ = __turbopack_context__.i(73761);
var __TURBOPACK__imported__module__77167__ = __turbopack_context__.i(77167);
var __TURBOPACK__imported__module__15284__ = __turbopack_context__.i(15284);
var __TURBOPACK__imported__module__1502__ = __turbopack_context__.i(1502);
"use client";
;
;
;
;
;
;
;
;
const corta = (a)=>`${a.slice(0, 6)}…${a.slice(-5)}`;
function ReputacionPage() {
    const propia = (0, __TURBOPACK__imported__module__1502__["z"])();
    const [cuenta, setCuenta] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [buscada, setBuscada] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [rep, setRep] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [colab, setColab] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [leyendo, setLeyendo] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    // La dirección propia va cargada: antes el campo quedaba vacío y el placeholder "G…" se leía como un corte.
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        if (propia?.direccion) setCuenta((valor)=>valor || propia.direccion);
    }, [
        propia?.direccion
    ]);
    const { dolar } = (0, __TURBOPACK__imported__module__77167__["S"])();
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const valor = new URLSearchParams(location.search).get("cuenta") ?? "";
        if (valor) {
            setCuenta(valor);
            void buscar(valor);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    async function buscar(direccion) {
        const limpia = direccion.trim().toUpperCase();
        if (!/^G[A-Z2-7]{55}$/.test(limpia)) {
            setError("Eso no parece una dirección de cuenta: empieza con G y tiene 56 caracteres.");
            setRep(null);
            return;
        }
        setError("");
        setLeyendo(true);
        setBuscada(limpia);
        try {
            // Las dos lecturas van en paralelo: la de colaborador recorre las entregas una por una.
            const [reputacion, colaboracion] = await Promise.all([
                (0, __TURBOPACK__imported__module__15284__["$"])(limpia),
                (0, __TURBOPACK__imported__module__15284__["X"])(limpia).catch(()=>null)
            ]);
            setRep(reputacion);
            setColab(colaboracion);
        } catch  {
            setError("No pude leer esa cuenta. Probá de nuevo.");
            setRep(null);
            setColab(null);
        } finally{
            setLeyendo(false);
        }
    }
    function enviar(e) {
        e.preventDefault();
        void buscar(cuenta);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
        className: "app grad-page project-container",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__73761__["d"], {}),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("main", {
                className: "main",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                    className: "proy",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "main project-live",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("header", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h1", {
                                        className: "screen-title",
                                        children: "Reputación"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                        className: "screen-sub",
                                        children: "Lo que dejó una cuenta en el contrato: entregas, cierres y plata cobrada."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("form", {
                                className: "pcard project-find",
                                onSubmit: enviar,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("label", {
                                        className: "field",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                children: "Dirección de cuenta"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                                                className: "mono",
                                                value: cuenta,
                                                onChange: (e)=>setCuenta(e.target.value),
                                                placeholder: "Pegá la dirección de la cuenta",
                                                autoCapitalize: "none",
                                                autoCorrect: "off",
                                                spellCheck: false
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                        type: "submit",
                                        className: "link",
                                        disabled: leyendo,
                                        children: leyendo ? "Leyendo…" : "Ver"
                                    })
                                ]
                            }),
                            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                className: "login-error",
                                role: "alert",
                                children: error
                            }),
                            rep && colab && colab.entregas > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("article", {
                                className: "pcard",
                                "aria-label": "Lo que cobró como colaborador",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "head",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "txt",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                                                        className: "nm",
                                                        children: "Como colaborador"
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "who",
                                                        children: colab.entregas === 1 ? "Una entrega con una parte a su nombre" : `${colab.entregas} entregas con una parte a su nombre`
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: `chip${colab.cobradas > 0 ? " ok" : ""}`,
                                                children: colab.cobradas > 0 ? "Con cobros" : "Sin cobros"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "rep-grid",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "rep-cell",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "n",
                                                        children: colab.entregas
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "k",
                                                        children: "en el reparto"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "rep-cell",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "n",
                                                        children: colab.cobradas
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "k",
                                                        children: "cobradas"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "rep-cell",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "n",
                                                        children: colab.pendientes
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "k",
                                                        children: "sin cobrar"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "fig",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                                className: "big",
                                                children: [
                                                    colab.cobrado,
                                                    " TST"
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "of",
                                                children: "cobrados como colaborador"
                                            })
                                        ]
                                    }),
                                    (0, __TURBOPACK__imported__module__77167__["r"])(colab.por_cobrar) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "ars",
                                        children: [
                                            "Le queda por cobrar ",
                                            colab.por_cobrar,
                                            " TST"
                                        ]
                                    }),
                                    colab.lista.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("ul", {
                                        className: "project-split-list",
                                        children: colab.lista.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                        children: d.nombre
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                                        className: "mono",
                                                        children: [
                                                            "#",
                                                            d.id
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("strong", {
                                                        children: [
                                                            d.monto,
                                                            " TST ",
                                                            d.cobrado ? "· cobrado" : "· sin cobrar"
                                                        ]
                                                    })
                                                ]
                                            }, d.id))
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                        className: "of",
                                        children: "Leído de la cadena: el reparto de cada entrega y la marca de cobro del contrato. La misma consulta la puede repetir cualquiera con esta dirección."
                                    })
                                ]
                            }),
                            rep && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("article", {
                                className: "pcard",
                                "aria-label": "Reputación en la cadena",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "head",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "txt",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                                                        className: "nm",
                                                        children: corta(rep.address)
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "who",
                                                        children: rep.desde ? `En Trato desde ${rep.desde}` : colab && colab.entregas > 0 ? "Sin entregas propias todavía" : "Sin entregas todavía"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: `chip${rep.cerradas > 0 || (colab?.cobradas ?? 0) > 0 ? " ok" : ""}`,
                                                children: rep.cerradas > 0 || (colab?.cobradas ?? 0) > 0 ? "Con historial" : "Nueva"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "rep-grid",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "rep-cell",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "n",
                                                        children: rep.cerradas
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "k",
                                                        children: rep.cerradas === 1 ? "entrega cerrada" : "entregas cerradas"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "rep-cell",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "n",
                                                        children: rep.depositadas
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "k",
                                                        children: "con depósito"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "rep-cell",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "n",
                                                        children: rep.clientes
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "k",
                                                        children: "clientes distintos"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "fig",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                                className: "big",
                                                children: [
                                                    rep.cobrado_usdc,
                                                    " TST"
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "of",
                                                children: "cobrados en total"
                                            })
                                        ]
                                    }),
                                    dolar && (0, __TURBOPACK__imported__module__77167__["r"])(rep.cobrado_usdc) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "ars",
                                        children: [
                                            "≈ $ ",
                                            (0, __TURBOPACK__imported__module__77167__["s"])((0, __TURBOPACK__imported__module__77167__["r"])(rep.cobrado_usdc), dolar.ars),
                                            " ARS"
                                        ]
                                    }),
                                    rep.cerradas_lista.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("ul", {
                                        className: "project-split-list",
                                        children: rep.cerradas_lista.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                        children: d.nombre
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                        className: "mono",
                                                        children: d.fecha ?? `#${d.id}`
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("strong", {
                                                        children: [
                                                            d.monto,
                                                            " TST"
                                                        ]
                                                    })
                                                ]
                                            }, d.id))
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                        className: "of",
                                        children: [
                                            "Leído de la cadena: ",
                                            rep.leidas,
                                            " ",
                                            rep.leidas === 1 ? "entrega" : "entregas",
                                            rep.fallidas ? ` · ${rep.fallidas} no se pudieron leer` : "",
                                            ". Cualquiera puede repetir esta consulta con la misma dirección."
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                        className: "link",
                                        href: `https://stellar.expert/explorer/testnet/account/${rep.address}`,
                                        target: "_blank",
                                        rel: "noreferrer",
                                        children: "Ver la cuenta en el explorador"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__22016__["default"], {
                                href: "/proyectos",
                                className: "link",
                                children: "‹ Volver a Proyectos"
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__73761__["e"], {
                active: "proyectos"
            })
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    ReputacionPage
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