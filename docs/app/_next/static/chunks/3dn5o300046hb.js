(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[43974,((__turbopack_context__) => {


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
}),1502,((__turbopack_context__) => {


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
    "c",
    0,
    salir,
    "d",
    0,
    sesion,
    "e",
    0,
    guardarSesion,
    "s",
    0,
    cuentaActual,
    "t",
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