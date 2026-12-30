(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[71922,3258, 
89601, 
93237, 
68576, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/src/components/login.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
/**
 * La puerta de entrada: usuario y clave, sin registro ni recuperación. Los valida el worker y
 * devuelve un token de sesión; acá solo se guarda. Se dibuja recién cuando React está montado,
 * así que si el botón se ve, el toque responde.
 */ var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
// MERGED MODULE: [project]/src/components/portal.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__1 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__74080__ = __turbopack_context__.i(74080);
"use client";
;
;
function Portal({ children }) {
    const [montado, setMontado] = (0, __TURBOPACK__imported__module__71645__1["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__1["useEffect"])(()=>setMontado(true), []);
    if (!montado) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__74080__["createPortal"])(children, document.body);
}
__turbopack_context__.s([
    "f",
    0,
    Portal
], 3258);
var __TURBOPACK__imported__module__1502__ = __turbopack_context__.i(1502);
var __TURBOPACK__imported__module__43974__ = __turbopack_context__.i(43974);
"use client";
;
;
;
;
;
const PROXY = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
function Login({ onPick }) {
    const [usuario, setUsuario] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [clave, setClave] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [enviando, setEnviando] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [jurado, setJurado] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [hayJurado, setHayJurado] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    async function entrar() {
        if (enviando) return;
        setError(null);
        setEnviando(true);
        try {
            const respuesta = await fetch(`${PROXY.replace(/\/+$/, "")}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    usuario,
                    clave
                })
            });
            const cuerpo = await respuesta.json().catch(()=>({}));
            if (!respuesta.ok || !cuerpo.token || !cuerpo.cuenta) {
                setError(respuesta.status === 401 ? "Usuario o clave incorrectos." : respuesta.status === 429 ? "Muchos intentos seguidos. Esperá un minuto." : "No pude entrar. Probá de nuevo.");
                return;
            }
            const sesion = {
                token: cuerpo.token,
                cuenta: cuerpo.cuenta,
                nombre: cuerpo.nombre ?? ""
            };
            (0, __TURBOPACK__imported__module__1502__["e"])(sesion);
            onPick(sesion);
        } catch  {
            setError("No pude hablar con el servidor. Probá de nuevo.");
        } finally{
            setEnviando(false);
        }
    }
    // La cuenta de jurados aparece sola el 20/12 a las 10:00: no hace falta tocar codigo ni deployar.
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>setHayJurado((0, __TURBOPACK__imported__module__1502__["o"])()), []);
    async function entrarComoJurado() {
        if (jurado) return;
        setError(null);
        setJurado(true);
        try {
            const sesion = await (0, __TURBOPACK__imported__module__1502__["k"])();
            if (!sesion) {
                setError("No pude abrir la cuenta de jurados. Proba de nuevo.");
                return;
            }
            onPick(sesion);
        } finally{
            setJurado(false);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Portal, {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
            className: "sheet-backdrop login-velo",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "sheet login",
                role: "dialog",
                "aria-modal": "true",
                "aria-label": "Entrar a Trato",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                        className: "sheet-grab"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "login-head",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "login-mark",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__43974__["_"], {
                                    size: 20
                                })
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                        className: "profile-name",
                                        children: "Entrá a Trato"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                        className: "profile-sub",
                                        children: "Con el usuario y la clave que te pasaron"
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("label", {
                        className: "field",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                children: "Usuario"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                                value: usuario,
                                autoCapitalize: "none",
                                autoCorrect: "off",
                                spellCheck: false,
                                onChange: (event)=>setUsuario(event.target.value)
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("label", {
                        className: "field",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                children: "Clave"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                                type: "password",
                                value: clave,
                                autoCapitalize: "none",
                                autoCorrect: "off",
                                spellCheck: false,
                                onChange: (event)=>setClave(event.target.value),
                                onKeyDown: (event)=>{
                                    if (event.key === "Enter") void entrar();
                                }
                            })
                        ]
                    }),
                    error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                        className: "login-error",
                        children: error
                    }) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                        className: "primary-btn",
                        disabled: enviando || !usuario.trim() || !clave,
                        onClick: ()=>void entrar(),
                        children: enviando ? "Entrando…" : "Entrar"
                    }),
                    hayJurado && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "login-cuentas",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                children: "O entrá a la cuenta de jurados"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: "demo-btn",
                                type: "button",
                                disabled: jurado,
                                onClick: ()=>void entrarComoJurado(),
                                children: jurado ? "Abriendo…" : "Cuenta de jurados"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                        className: "login-pie",
                        children: "Es plata de prueba: nada de esto es dinero real."
                    })
                ]
            })
        })
    });
}
__turbopack_context__.s([
    "f",
    0,
    Login
], 71922);
// MERGED MODULE: [project]/src/components/rol-gate.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__1 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__2 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/src/components/onboarding.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__2 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__3 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/src/lib/roles.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__4 = __TURBOPACK__imported__module__71645__;
"use client";
;
const CLAVE = "trato.rol";
const EVENTO = "trato-rol";
function leerRol() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const valor = window.localStorage.getItem(CLAVE);
        return valor === "cliente" || valor === "equipo" ? valor : null;
    } catch  {
        return null;
    }
}
function guardarRol(rol) {
    try {
        if (rol) window.localStorage.setItem(CLAVE, rol);
        else window.localStorage.removeItem(CLAVE);
    } catch  {
    /* sin storage se vuelve a preguntar la próxima vez */ }
    window.dispatchEvent(new Event(EVENTO));
}
function useRol() {
    const [rol, setRol] = (0, __TURBOPACK__imported__module__71645__4["useState"])(undefined);
    (0, __TURBOPACK__imported__module__71645__4["useEffect"])(()=>{
        setRol(leerRol());
        const cambia = ()=>setRol(leerRol());
        window.addEventListener(EVENTO, cambia);
        return ()=>window.removeEventListener(EVENTO, cambia);
    }, []);
    return [
        rol,
        (nuevo)=>guardarRol(nuevo)
    ];
}
const NOMBRE_ROL = {
    cliente: "Cliente",
    equipo: "Equipo"
};
/**
 * Si ya se preguntó el rol, aunque la persona haya dicho "Ahora no". Sin esto la pregunta volvía a
 * aparecer cada vez que se entra a la app desde otra pantalla.
 */ const CLAVE_PREGUNTADO = "trato.rol.preguntado";
function rolPreguntado() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        return window.localStorage.getItem(CLAVE_PREGUNTADO) === "1";
    } catch  {
        return true;
    }
}
function marcarRolPreguntado() {
    try {
        window.localStorage.setItem(CLAVE_PREGUNTADO, "1");
    } catch  {
    /* sin storage se vuelve a preguntar la próxima vez */ }
}
__turbopack_context__.s([
    "M",
    0,
    rolPreguntado,
    "o",
    0,
    guardarRol,
    "p",
    0,
    useRol,
    "v",
    0,
    NOMBRE_ROL,
    "y",
    0,
    marcarRolPreguntado
], 89601);
"use client";
;
;
;
;
const OPCIONES = [
    {
        rol: "cliente",
        titulo: "Soy cliente",
        detalle: "Tengo que pagar una entrega y ver la constancia."
    },
    {
        rol: "equipo",
        titulo: "Soy del equipo",
        detalle: "Armo la entrega, reparto el pago y cobro mi parte."
    }
];
function Onboarding({ onDone, actual }) {
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__3["useState"])("");
    function elegir(rol) {
        try {
            guardarRol(rol);
            onDone();
        } catch  {
            setError("El navegador no dejó guardar la elección.");
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])(Portal, {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("div", {
            className: "sheet-backdrop login-velo",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("div", {
                className: "sheet login",
                role: "dialog",
                "aria-modal": "true",
                "aria-label": "Cómo vas a usar Trato",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("div", {
                        className: "sheet-grab"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("div", {
                        className: "login-head",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("div", {
                                    className: "profile-name",
                                    children: "¿Cómo vas a usar Trato?"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("div", {
                                    className: "profile-sub",
                                    children: "Elegí una y la app habla en tu idioma. Se cambia después."
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("div", {
                        className: "rol-pick",
                        children: OPCIONES.map((opcion)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("button", {
                                type: "button",
                                className: `rol-card${actual === opcion.rol ? " on" : ""}`,
                                onClick: ()=>elegir(opcion.rol),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("span", {
                                        className: `rol-dot ${opcion.rol}`,
                                        "aria-hidden": "true"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("b", {
                                                children: opcion.titulo
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("span", {
                                                className: "rol-sub",
                                                children: opcion.detalle
                                            })
                                        ]
                                    })
                                ]
                            }, opcion.rol))
                    }),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("p", {
                        className: "login-error",
                        children: error
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("button", {
                        type: "button",
                        className: "rol-skip",
                        onClick: onDone,
                        children: "Ahora no"
                    })
                ]
            })
        })
    });
}
__turbopack_context__.s([
    "f",
    0,
    Onboarding
], 93237);
"use client";
;
;
;
;
function RolGate() {
    const [rol] = useRol();
    const [abierto, setAbierto] = (0, __TURBOPACK__imported__module__71645__2["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>{
        // `undefined` es "todavía no se leyó": no se pregunta hasta saber si ya hay rol guardado.
        if (rol === undefined) return;
        if (rol === null && !rolPreguntado()) setAbierto(true);
    }, [
        rol
    ]);
    if (!abierto) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(Onboarding, {
        actual: rol ?? null,
        onDone: ()=>{
            marcarRolPreguntado();
            setAbierto(false);
        }
    });
}
__turbopack_context__.s([
    "f",
    0,
    RolGate
], 68576);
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
}),3579,((__turbopack_context__) => {


/**
 * Modo demo: las entregas que fueron pruebas técnicas no se muestran en la lista de Proyectos ni en
 * el carrusel de Inicio. El contrato no tiene un campo para marcarlas y no se puede borrar nada de
 * la cadena, así que se dejan afuera acá, con una lista escrita a mano y revisada entrega por
 * entrega: no es un filtro por nombre, es una lista cerrada. Cualquier entrega que no esté en esta
 * lista se sigue viendo igual, incluidas las de gente real.
 *
 * Nada se esconde: con "Ver también las de prueba" vuelven a la lista, y cualquier entrega se abre
 * por número en "Abrir entrega" o en el explorador. Está documentado en el README.
 */ const ENTREGAS_DE_PRUEBA = [
    {
        id: 1,
        motivo: "primera corrida del contrato, sin nombre"
    },
    {
        id: 2,
        motivo: "primera corrida del contrato, sin nombre"
    },
    {
        id: 3,
        motivo: "primera corrida del contrato, sin nombre"
    },
    {
        id: 6,
        motivo: "prueba del agente, Café La Casona"
    },
    {
        id: 7,
        motivo: "prueba del agente, Café La Casona"
    },
    {
        id: 8,
        motivo: "prueba del agente, Café La Casona"
    },
    {
        id: 9,
        motivo: "prueba del agente, Café La Casona"
    },
    {
        id: 10,
        motivo: "prueba del agente, Café La Casona"
    },
    {
        id: 11,
        motivo: "prueba del agente, Café La Casona"
    },
    {
        id: 12,
        motivo: "prueba del agente, Café La Casona"
    },
    {
        id: 13,
        motivo: "prueba de firma en el worker"
    },
    {
        id: 14,
        motivo: "prueba de firma en el worker"
    },
    {
        id: 15,
        motivo: "prueba de firma en el worker"
    },
    {
        id: 16,
        motivo: "prueba de firma en el worker"
    },
    {
        id: 17,
        motivo: "copia de la prueba de Café La Casona"
    },
    {
        id: 18,
        motivo: "prueba del pago de 0,01 TST"
    },
    {
        id: 19,
        motivo: "prueba del pago de 0,01 TST"
    },
    {
        id: 28,
        motivo: "prueba de set_splits"
    },
    {
        id: 30,
        motivo: "prueba de creación, sin nombre"
    },
    {
        id: 31,
        motivo: "prueba de creación, sin nombre"
    },
    {
        id: 32,
        motivo: "prueba de creación, sin nombre"
    },
    {
        id: 33,
        motivo: "prueba de creación, sin nombre"
    },
    {
        id: 34,
        motivo: "prueba de creación, sin nombre"
    },
    {
        id: 35,
        motivo: "prueba de creación, sin nombre"
    },
    {
        id: 36,
        motivo: "prueba de creación, sin nombre"
    },
    {
        id: 37,
        motivo: "prueba de creación, sin nombre"
    },
    {
        id: 38,
        motivo: "prueba del link de pago"
    },
    {
        id: 39,
        motivo: "prueba del link de pago"
    },
    {
        id: 40,
        motivo: "prueba del link de pago"
    },
    {
        id: 41,
        motivo: "prueba de pago con wallet"
    },
    {
        id: 42,
        motivo: "prueba de la caída del SDK"
    },
    {
        id: 43,
        motivo: "prueba sin SDK"
    },
    {
        id: 44,
        motivo: "prueba con Albedo como colaborador"
    },
    {
        id: 46,
        motivo: "prueba de wallet externa"
    },
    {
        id: 47,
        motivo: "prueba de crear.html"
    },
    {
        id: 48,
        motivo: "prueba de crear.html"
    },
    {
        id: 56,
        motivo: "prueba de auditoría"
    }
];
const PRUEBAS = new Set(ENTREGAS_DE_PRUEBA.map((entrega)=>entrega.id));
const CANTIDAD_DE_PRUEBAS = ENTREGAS_DE_PRUEBA.length;
function esPrueba(id) {
    return PRUEBAS.has(id);
}
__turbopack_context__.s([
    "f",
    0,
    esPrueba
]);
}),71081,((__turbopack_context__) => {


/** Invitaciones al reparto: el que arma el trato no pega direcciones, cada persona pone la suya. */ var __TURBOPACK__imported__module__1502__ = __turbopack_context__.i(1502);
"use client";
;
const PROXY = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
const base = ()=>PROXY.replace(/\/+$/, "");
function token() {
    const actual = (0, __TURBOPACK__imported__module__1502__["d"])();
    if (!actual) throw new Error("Se cerró la sesión. Volvé a entrar.");
    return actual.token;
}
async function crearInvitacion(datos) {
    const r = await fetch(`${base()}/invite`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token()}`
        },
        body: JSON.stringify(datos)
    });
    const cuerpo = await r.json().catch(()=>({}));
    if (!r.ok || !cuerpo.id) throw new Error(cuerpo.error?.message ?? "No pude crear la invitación.");
    return cuerpo;
}
async function leerInvitacion(id) {
    const r = await fetch(`${base()}/invite?id=${encodeURIComponent(id)}`);
    if (!r.ok) return null;
    return await r.json().catch(()=>null);
}
async function cargarDireccion(id, direccion) {
    const r = await fetch(`${base()}/invite/address`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id,
            direccion
        })
    });
    const cuerpo = await r.json().catch(()=>({}));
    if (!r.ok) throw new Error(cuerpo.error?.message ?? "No pude guardar la dirección.");
    return cuerpo;
}
async function aprobarInvitacion(id, aprobada = true) {
    const r = await fetch(`${base()}/invite/approve`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token()}`
        },
        body: JSON.stringify({
            id,
            aprobada
        })
    });
    const cuerpo = await r.json().catch(()=>({}));
    if (!r.ok) throw new Error(cuerpo.error?.message ?? "No pude aprobarla.");
    return cuerpo;
}
async function actualizarInvitacion(id, datos) {
    const r = await fetch(`${base()}/invite/update`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token()}`
        },
        body: JSON.stringify({
            id,
            ...datos
        })
    });
    const cuerpo = await r.json().catch(()=>({}));
    if (!r.ok) throw new Error(cuerpo.error?.message ?? "No pude actualizar la invitación.");
    return cuerpo;
}
async function anularInvitacion(id) {
    const r = await fetch(`${base()}/invite/void`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token()}`
        },
        body: JSON.stringify({
            id
        })
    });
    if (!r.ok) {
        const cuerpo = await r.json().catch(()=>({}));
        throw new Error(cuerpo.error?.message ?? "No pude anular el link.");
    }
}
async function estadosInvitaciones(ids) {
    if (!ids.length) return [];
    const r = await fetch(`${base()}/invites?ids=${encodeURIComponent(ids.join(","))}`, {
        headers: {
            Authorization: `Bearer ${token()}`
        }
    });
    if (!r.ok) return [];
    const cuerpo = await r.json().catch(()=>({}));
    return cuerpo.invitaciones ?? [];
}
function linkWhatsapp(link, nombre, trabajo, pct) {
    const texto = `Hola ${nombre}, te sumé al reparto de "${trabajo}" (${pct}%). Entrá a este link y poné tu dirección de Stellar: ${link}`;
    return `https://wa.me/?text=${encodeURIComponent(texto)}`;
}
__turbopack_context__.s([
    "$",
    0,
    leerInvitacion,
    "A",
    0,
    linkWhatsapp,
    "B",
    0,
    crearInvitacion,
    "L",
    0,
    anularInvitacion,
    "Y",
    0,
    estadosInvitaciones,
    "_",
    0,
    actualizarInvitacion,
    "b",
    0,
    cargarDireccion,
    "q",
    0,
    aprobarInvitacion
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