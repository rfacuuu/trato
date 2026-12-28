(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,71922,3258, 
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
var __TURBOPACK__imported__module__1502__1 = __TURBOPACK__imported__module__1502__;
"use client";
;
;
;
;
;
function RolGate() {
    const [rol, setRol] = useRol();
    const [abierto, setAbierto] = (0, __TURBOPACK__imported__module__71645__2["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>{
        // `undefined` es "todavía no se leyó": no se pregunta hasta saber si ya hay rol guardado.
        if (rol === undefined) return;
        if (rol !== null || rolPreguntado()) return;
        // En el acceso de jurados no se pregunta: arranca en equipo, que es el rol con el que se
        // crean y se pagan las entregas. Un cartel encima de la primera pantalla es lo peor que
        // puede ver alguien que entra a mirar.
        if ((0, __TURBOPACK__imported__module__1502__1["U"])((0, __TURBOPACK__imported__module__1502__1["d"])())) {
            setRol("equipo");
            marcarRolPreguntado();
            return;
        }
        setAbierto(true);
    }, [
        rol,
        setRol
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
})]);})()