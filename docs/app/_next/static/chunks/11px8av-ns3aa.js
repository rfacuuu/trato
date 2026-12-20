(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[17685,((__turbopack_context__) => {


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
"use client";
;
;
;
;
;
;
;
const corta = (a)=>`${a.slice(0, 6)}…${a.slice(-5)}`;
function ReputacionPage() {
    const [cuenta, setCuenta] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [buscada, setBuscada] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [rep, setRep] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [leyendo, setLeyendo] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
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
            setError("Eso no parece una dirección de Stellar: empieza con G y tiene 56 caracteres.");
            setRep(null);
            return;
        }
        setError("");
        setLeyendo(true);
        setBuscada(limpia);
        try {
            setRep(await (0, __TURBOPACK__imported__module__15284__["$"])(limpia));
        } catch  {
            setError("No pude leer esa cuenta en Stellar testnet. Probá de nuevo.");
            setRep(null);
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "label",
                                        children: "Stellar testnet"
                                    }),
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
                                                children: "Dirección de Stellar"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                                                className: "mono",
                                                value: cuenta,
                                                onChange: (e)=>setCuenta(e.target.value),
                                                placeholder: "G…",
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
                                                        children: rep.desde ? `En Trato desde ${rep.desde}` : "Sin entregas todavía"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: `chip${rep.cerradas > 0 ? " ok" : ""}`,
                                                children: rep.cerradas > 0 ? "Con historial" : "Nueva"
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
                                                        children: "entregas cerradas"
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
                                                    "$",
                                                    rep.cobrado_usdc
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
                                                            "$",
                                                            d.monto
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
}),1502,((__turbopack_context__) => {


var __TURBOPACK__imported__module__47167__ = /*#__PURE__*/ __turbopack_context__.i(47167);
/**
 * La sesión de la app: se entra con usuario y clave contra el worker, y la sesión dice con qué
 * cuenta se firma. Nada de esto decide permisos acá: el worker valida las credenciales y firma
 * solo si el token de la sesión corresponde a la cuenta pedida.
 */ var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__64705__ = __turbopack_context__.i(64705);
"use client";
;
;
const CUENTAS = [
    {
        id: "demo",
        nombre: "Cuenta demo",
        detalle: "Para jurados · ya fondeada en testnet",
        direccion: __TURBOPACK__imported__module__64705__["default"].accounts.demo
    },
    {
        id: "mia",
        nombre: "Mi cuenta",
        detalle: "La que uso para probar los tratos",
        direccion: __TURBOPACK__imported__module__64705__["default"].accounts.mia
    }
];
const CLAVE = "trato.sesion";
const EVENTO = "trato-cuenta";
function sesion() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const crudo = window.localStorage.getItem(CLAVE);
        if (!crudo) return null;
        const datos = JSON.parse(crudo);
        if (!datos?.token || !CUENTAS.some((cuenta)=>cuenta.id === datos.cuenta)) return null;
        return datos;
    } catch  {
        return null;
    }
}
function guardarSesion(nueva) {
    window.localStorage.setItem(CLAVE, JSON.stringify(nueva));
    window.dispatchEvent(new Event(EVENTO));
}
function salir() {
    window.localStorage.removeItem(CLAVE);
    window.dispatchEvent(new Event(EVENTO));
}
function cuentaActual() {
    const actual = sesion();
    return actual ? CUENTAS.find((cuenta)=>cuenta.id === actual.cuenta) ?? null : null;
}
function useSesion() {
    const [actual, setActual] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        setActual(sesion());
        const cambia = ()=>setActual(sesion());
        window.addEventListener(EVENTO, cambia);
        return ()=>window.removeEventListener(EVENTO, cambia);
    }, []);
    return actual;
}
function useCuenta() {
    const actual = useSesion();
    return actual ? CUENTAS.find((cuenta)=>cuenta.id === actual.cuenta) ?? null : null;
}
async function entrarDemo() {
    const proxy = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
    try {
        const r = await fetch(`${proxy.replace(/\/+$/, "")}/demo`, {
            method: "POST"
        });
        if (!r.ok) return null;
        const cuerpo = await r.json();
        if (!cuerpo.token || !cuerpo.cuenta) return null;
        const sesion = {
            token: cuerpo.token,
            cuenta: cuerpo.cuenta,
            nombre: cuerpo.nombre ?? "Cuenta demo"
        };
        guardarSesion(sesion);
        return sesion;
    } catch  {
        return null;
    }
}
const JURADOS_DESDE = __TURBOPACK__imported__module__47167__["default"].env.NEXT_PUBLIC_JURADOS_DESDE ?? "2026-12-20T13:00:00Z";
function juradosDisponible(ahora = Date.now()) {
    const desde = Date.parse(JURADOS_DESDE);
    return !Number.isFinite(desde) || ahora >= desde;
}
function esDemo(sesion) {
    return sesion?.cuenta === "demo";
}
function reiniciarDemo() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const claves = [];
    for(let i = 0; i < window.localStorage.length; i += 1){
        const clave = window.localStorage.key(i);
        if (clave && clave.startsWith("trato.") && clave !== CLAVE) claves.push(clave);
    }
    for (const clave of claves)window.localStorage.removeItem(clave);
    window.dispatchEvent(new Event(EVENTO));
}
async function estadoJurado(token) {
    const proxy = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
    try {
        const r = await fetch(`${proxy.replace(/\/+$/, "")}/admin/jurado`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        if (!r.ok) return null;
        const cuerpo = await r.json();
        return Boolean(cuerpo.activo);
    } catch  {
        return null;
    }
}
async function cambiarJurado(token, activo) {
    const proxy = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
    try {
        const r = await fetch(`${proxy.replace(/\/+$/, "")}/admin/jurado`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                activo
            })
        });
        if (!r.ok) return null;
        const cuerpo = await r.json();
        return Boolean(cuerpo.activo);
    } catch  {
        return null;
    }
}
__turbopack_context__.s([
    "$",
    0,
    estadoJurado,
    "H",
    0,
    CUENTAS,
    "N",
    0,
    cambiarJurado,
    "U",
    0,
    esDemo,
    "c",
    0,
    salir,
    "d",
    0,
    sesion,
    "e",
    0,
    guardarSesion,
    "k",
    0,
    entrarDemo,
    "o",
    0,
    juradosDisponible,
    "s",
    0,
    cuentaActual,
    "t",
    0,
    reiniciarDemo,
    "u",
    0,
    useSesion,
    "z",
    0,
    useCuenta
]);
}),77167,((__turbopack_context__) => {


/**
 * El precio en pesos, al lado del precio en el token.
 *
 * La app es estática, así que la cotización la sirve el worker (`/rates`, cacheada diez minutos
 * contra dolarapi.com). Si el worker no contesta, se usa la última que quedó en esta pestaña y se
 * dice que es vieja: el número en token siempre está, el de pesos es una referencia.
 */ var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
"use client";
;
const PROXY = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
const CLAVE = "trato.dolar.v1";
const TTL = 10 * 60 * 1000;
function leerCache() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const crudo = window.sessionStorage.getItem(CLAVE);
        if (!crudo) return null;
        const datos = JSON.parse(crudo);
        return Number.isFinite(datos?.ars) && datos.ars > 0 ? datos : null;
    } catch  {
        return null;
    }
}
function guardarCache(dolar) {
    try {
        window.sessionStorage.setItem(CLAVE, JSON.stringify(dolar));
    } catch  {
    /* sin storage la cotización se vuelve a pedir: no rompe nada */ }
}
function useDolar() {
    const [dolar, setDolar] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [estado, setEstado] = (0, __TURBOPACK__imported__module__71645__["useState"])("cargando");
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const cache = leerCache();
        if (cache) {
            setDolar(cache);
            setEstado("listo");
            if (Date.now() - cache.at < TTL) return;
        }
        let vivo = true;
        (async ()=>{
            try {
                const r = await fetch(`${PROXY.replace(/\/+$/, "")}/rates`, {
                    signal: AbortSignal.timeout(7000)
                });
                if (!r.ok) throw new Error(String(r.status));
                const datos = await r.json();
                if (!Number.isFinite(datos.ars) || Number(datos.ars) <= 0) throw new Error("sin cotización");
                const fresco = {
                    ars: Number(datos.ars),
                    fuente: datos.fuente ?? "dólar blue",
                    at: Date.now(),
                    vieja: Boolean(datos.vieja)
                };
                guardarCache(fresco);
                if (vivo) {
                    setDolar(fresco);
                    setEstado("listo");
                }
            } catch  {
                if (vivo && !cache) setEstado("sin dato");
            }
        })();
        return ()=>{
            vivo = false;
        };
    }, []);
    return {
        dolar,
        estado
    };
}
function aNumero(texto) {
    const limpio = String(texto).trim().replace(/\./g, "").replace(",", ".");
    const n = Number(limpio);
    return Number.isFinite(n) ? n : 0;
}
function pesos(monto, ars) {
    const valor = monto * ars;
    return valor.toLocaleString("es-AR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: valor >= 1000 ? 0 : 2
    });
}
__turbopack_context__.s([
    "S",
    0,
    useDolar,
    "r",
    0,
    aNumero,
    "s",
    0,
    pesos
]);
})]})(),64705,((__turbopack_context__, module, exports) => {

module.exports = {
    "contractId": "CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E",
    "rpcUrl": "https://soroban-testnet.stellar.org",
    "readSource": "GB26UMBVJSR36WFIJJKAT7W2RRLUM75KAUF7ZKOROJFMYGAJGC6WDGHI",
    "tokenId": "CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI",
    "tokenSymbol": "TST",
    "accounts": {
        "demo": "GCOOYPF6UOJVGCKTPJCGMUGZ7RZEMXI2ZKG7ZUB4NRQFQDWAAXZEH572",
        "mia": "GB26UMBVJSR36WFIJJKAT7W2RRLUM75KAUF7ZKOROJFMYGAJGC6WDGHI"
    }
};
})]);