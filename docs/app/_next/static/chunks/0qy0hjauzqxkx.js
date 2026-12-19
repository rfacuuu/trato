(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[22917,((__turbopack_context__) => {


var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
/** Lo que ve la persona invitada: de qué trato se trata, cuánto le toca y dónde pone su dirección. */ var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__71081__ = __turbopack_context__.i(71081);
"use client";
;
;
;
function Invitacion() {
    const [id, setId] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [inv, setInv] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [estado, setEstado] = (0, __TURBOPACK__imported__module__71645__["useState"])("cargando");
    const [direccion, setDireccion] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [guardando, setGuardando] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const buscado = new URLSearchParams(window.location.search).get("id") ?? "";
        setId(buscado);
        if (!buscado) {
            setEstado("error");
            return;
        }
        void (0, __TURBOPACK__imported__module__71081__["$"])(buscado).then((datos)=>{
            setInv(datos);
            setEstado(datos ? "listo" : "error");
            if (datos?.direccion) setDireccion(datos.direccion);
        });
    }, []);
    async function enviar() {
        if (!inv || guardando) return;
        if (direccion.trim().length < 10) {
            setError("Pegá tu dirección de Stellar completa: empieza con G y tiene 56 caracteres.");
            return;
        }
        setError(null);
        setGuardando(true);
        try {
            const actualizada = await (0, __TURBOPACK__imported__module__71081__["b"])(inv.id, direccion);
            setInv(actualizada);
        } catch (problema) {
            setError(problema instanceof Error ? problema.message : "No pude guardar la dirección.");
        } finally{
            setGuardando(false);
        }
    }
    const aprobada = inv?.estado === "aprobada";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("main", {
        className: "app grad-page invite-page",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
            className: "panel invite-panel",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h1", {
                    className: "screen-title",
                    children: "Tu parte del trato"
                }),
                estado === "cargando" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                    className: "screen-sub",
                    children: "Cargando la invitación…"
                }) : null,
                estado === "error" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                    className: "screen-sub",
                    children: "Ese link no sirve o la invitación ya no existe. Pedile otro a quien te invitó."
                }) : null,
                inv ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__43476__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                            className: "screen-sub",
                            children: [
                                inv.creador ? `${inv.creador} te sumó` : "Te sumaron",
                                " al reparto de ",
                                inv.trabajo,
                                "."
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                            className: "invite-card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                    className: "invite-k",
                                    children: "Te toca"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                    className: "invite-pct",
                                    children: [
                                        inv.persona.pct,
                                        "%"
                                    ]
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                    className: "invite-amt",
                                    children: inv.precio ? (Number(inv.precio) * inv.persona.pct / 100).toLocaleString("es-AR", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    }) : ""
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                    className: "invite-nombre",
                                    children: inv.persona.nombre
                                })
                            ]
                        }),
                        aprobada ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                            className: "invite-ok",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("b", {
                                    children: "✓ Listo."
                                }),
                                " Tu dirección quedó aprobada: ",
                                inv.direccion?.slice(0, 6),
                                "…",
                                inv.direccion?.slice(-6)
                            ]
                        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__43476__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("label", {
                                    className: "field",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                            children: "Tu dirección de Stellar"
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                                            value: direccion,
                                            onChange: (event)=>setDireccion(event.target.value),
                                            placeholder: "G…",
                                            autoCapitalize: "characters",
                                            autoCorrect: "off",
                                            spellCheck: false
                                        })
                                    ]
                                }),
                                error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                    className: "login-error",
                                    children: error
                                }) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                    className: "primary-btn",
                                    disabled: guardando,
                                    onClick: ()=>void enviar(),
                                    children: guardando ? "Guardando…" : inv.estado === "cargada" ? "Corregir mi dirección" : "Enviar mi dirección"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                    className: "invite-pie",
                                    children: inv.estado === "cargada" ? "Ya la cargaste. Podés corregirla hasta que la aprueben." : "El monto y el porcentaje los define quien te invitó: acá solo va tu dirección."
                                })
                            ]
                        })
                    ]
                }) : null
            ]
        })
    });
}
__turbopack_context__.s([
    "default",
    0,
    Invitacion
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