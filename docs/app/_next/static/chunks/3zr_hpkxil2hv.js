(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,47841,((__turbopack_context__) => {
"use strict";

// MERGED MODULE: [project]/src/app/proyectos/page.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
var __TURBOPACK__imported__module__22016__ = __turbopack_context__.i(22016);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__73761__ = __turbopack_context__.i(73761);
var __TURBOPACK__imported__module__71922__ = __turbopack_context__.i(71922);
// MERGED MODULE: [project]/src/components/onboarding.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__1 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__1 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__3258__ = __turbopack_context__.i(3258);
// MERGED MODULE: [project]/src/lib/roles.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__2 = __TURBOPACK__imported__module__71645__;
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
    const [rol, setRol] = (0, __TURBOPACK__imported__module__71645__2["useState"])(undefined);
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>{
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
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__1["useState"])("");
    function elegir(rol) {
        try {
            guardarRol(rol);
            onDone();
        } catch  {
            setError("El navegador no dejó guardar la elección.");
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(__TURBOPACK__imported__module__3258__["f"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
            className: "sheet-backdrop login-velo",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                className: "sheet login",
                role: "dialog",
                "aria-modal": "true",
                "aria-label": "Cómo vas a usar Trato",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                        className: "sheet-grab"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                        className: "login-head",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                                    className: "profile-name",
                                    children: "¿Cómo vas a usar Trato?"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                                    className: "profile-sub",
                                    children: "Elegí una y la app habla en tu idioma. Se cambia después."
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                        className: "rol-pick",
                        children: OPCIONES.map((opcion)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("button", {
                                type: "button",
                                className: `rol-card${actual === opcion.rol ? " on" : ""}`,
                                onClick: ()=>elegir(opcion.rol),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                        className: `rol-dot ${opcion.rol}`,
                                        "aria-hidden": "true"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("b", {
                                                children: opcion.titulo
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                                className: "rol-sub",
                                                children: opcion.detalle
                                            })
                                        ]
                                    })
                                ]
                            }, opcion.rol))
                    }),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("p", {
                        className: "login-error",
                        children: error
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("button", {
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
// MERGED MODULE: [project]/src/components/tour.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__2 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__3 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__3258__1 = __TURBOPACK__imported__module__3258__;
"use client";
;
;
;
const CLAVE1 = "trato.tour.v1";
function tourVisto() {
    try {
        return localStorage.getItem(CLAVE1) === "1";
    } catch  {
        return true;
    }
}
function marcarTourVisto() {
    try {
        localStorage.setItem(CLAVE1, "1");
    } catch  {
    /* sin storage se vuelve a mostrar la próxima vez */ }
}
function olvidarTour() {
    try {
        localStorage.removeItem(CLAVE1);
    } catch  {
    /* idem */ }
}
function Tour({ pasos, onDone }) {
    const [paso, setPaso] = (0, __TURBOPACK__imported__module__71645__3["useState"])(0);
    const [rect, setRect] = (0, __TURBOPACK__imported__module__71645__3["useState"])(null);
    const actual = pasos[paso];
    const medir = (0, __TURBOPACK__imported__module__71645__3["useCallback"])(()=>{
        if (!actual) return;
        const el = document.querySelector(actual.selector);
        setRect(el ? el.getBoundingClientRect() : null);
    }, [
        actual
    ]);
    (0, __TURBOPACK__imported__module__71645__3["useLayoutEffect"])(()=>{
        if (!actual) return;
        const el = document.querySelector(actual.selector);
        el?.scrollIntoView({
            block: "center",
            behavior: "smooth"
        });
        medir();
        const id = window.setInterval(medir, 250);
        window.addEventListener("resize", medir);
        window.addEventListener("scroll", medir, true);
        return ()=>{
            window.clearInterval(id);
            window.removeEventListener("resize", medir);
            window.removeEventListener("scroll", medir, true);
        };
    }, [
        actual,
        medir
    ]);
    (0, __TURBOPACK__imported__module__71645__3["useEffect"])(()=>{
        function tecla(e) {
            if (e.key === "Escape") {
                marcarTourVisto();
                onDone();
            }
        }
        window.addEventListener("keydown", tecla);
        return ()=>window.removeEventListener("keydown", tecla);
    }, [
        onDone
    ]);
    if (!actual) return null;
    function cerrar() {
        marcarTourVisto();
        onDone();
    }
    function siguiente() {
        if (paso + 1 >= pasos.length) cerrar();
        else setPaso(paso + 1);
    }
    // El globo va debajo del elemento; si no entra, arriba. Sin esto, en los pasos de abajo el
    // globo se salía de la pantalla y tapaba justo lo que estaba señalando.
    const ancho = 340;
    const margen = 14;
    const altoGlobo = 250;
    const abajo = rect ? rect.bottom + margen : 0;
    const arriba = rect ? rect.top - margen - altoGlobo : 0;
    const top = rect ? abajo + altoGlobo <= window.innerHeight - 12 ? abajo : Math.max(12, arriba) : 0;
    const estiloGlobo = rect ? {
        top,
        left: Math.max(12, Math.min(rect.left, window.innerWidth - ancho - 12)),
        width: ancho
    } : {
        top: "50%",
        left: "50%",
        width: ancho,
        transform: "translate(-50%, -50%)"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])(__TURBOPACK__imported__module__3258__1["f"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("div", {
            className: "tour",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": `Paso ${paso + 1} de ${pasos.length}`,
            children: [
                rect ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("div", {
                    className: "tour-foco",
                    style: {
                        top: rect.top - 6,
                        left: rect.left - 6,
                        width: rect.width + 12,
                        height: rect.height + 12,
                        borderRadius: 22
                    }
                }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("div", {
                    className: "tour-velo"
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("div", {
                    className: "tour-globo",
                    style: estiloGlobo,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("span", {
                            className: "tour-paso",
                            children: [
                                "Paso ",
                                paso + 1,
                                " de ",
                                pasos.length
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("h2", {
                            className: "tour-titulo",
                            children: actual.titulo
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("p", {
                            className: "tour-texto",
                            children: actual.texto
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("div", {
                            className: "tour-acciones",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("button", {
                                    type: "button",
                                    className: "tour-saltear",
                                    onClick: cerrar,
                                    children: "Saltear"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("button", {
                                    type: "button",
                                    className: "tour-siguiente",
                                    onClick: siguiente,
                                    children: paso + 1 >= pasos.length ? "Listo" : "Siguiente"
                                })
                            ]
                        })
                    ]
                })
            ]
        })
    });
}
var __TURBOPACK__imported__module__1502__ = __turbopack_context__.i(1502);
var __TURBOPACK__imported__module__15284__ = __turbopack_context__.i(15284);
// MERGED MODULE: [project]/src/lib/delivery-actions.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__13172__ = __turbopack_context__.i(13172);
var __TURBOPACK__imported__module__1502__1 = __TURBOPACK__imported__module__1502__;
var __TURBOPACK__imported__module__15284__1 = __TURBOPACK__imported__module__15284__;
"use client";
;
;
;
class TransactionError extends Error {
    hash;
    uncertain;
    constructor(message, hash, uncertain = false){
        super(message), this.hash = hash, this.uncertain = uncertain;
    }
}
const proxy = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
const knownHash = (hash)=>hash && /^[0-9a-f]{64}$/.test(hash) ? hash : undefined;
const transactionLink = (hash)=>`https://stellar.expert/explorer/testnet/tx/${hash}`;
/**
 * La clave de idempotencia de una intención: misma entrega, misma acción, misma cuenta.
 *
 * Se guarda en este navegador hasta que la operación queda confirmada. Si el envío se corta o la
 * respuesta se pierde, el reintento manda la misma clave y el worker devuelve el hash que ya salió
 * en vez de firmar una segunda transacción. El contrato también lo frena (un segundo cobro falla),
 * pero así el usuario ve "ya estaba hecha" y no un error de la red.
 */ function claveDe(action) {
    const id = "id" in action ? String(action.id) : "nueva";
    return `trato.op.${__TURBOPACK__imported__module__15284__1["z"]}.${action.action}.${id}`;
}
function claveIdempotencia(action) {
    const almacen = claveDe(action);
    try {
        const guardada = window.localStorage.getItem(almacen);
        if (guardada) return guardada;
        const nueva = (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`).replace(/[^A-Za-z0-9._:-]/g, "").slice(0, 60);
        window.localStorage.setItem(almacen, nueva);
        return nueva;
    } catch  {
        return `${action.action}-${Date.now()}`;
    }
}
function olvidarClave(action) {
    try {
        window.localStorage.removeItem(claveDe(action));
    } catch  {
    /* sin storage la clave vive solo en memoria: el servidor igual deduplica por hash */ }
}
async function confirmDelivery(hash) {
    const rpc = new __TURBOPACK__imported__module__13172__["rpc"].Server(__TURBOPACK__imported__module__15284__1["E"], {
        timeout: 8_000
    });
    for(let attempt = 0; attempt < 15; attempt += 1){
        try {
            const tx = await rpc.getTransaction(hash);
            if (tx.status === "SUCCESS") return {
                hash,
                value: tx.returnValue ? __TURBOPACK__imported__module__13172__["scValToNative"](tx.returnValue) : undefined
            };
            if (tx.status === "FAILED") throw new TransactionError("La transacción falló.", hash);
        } catch (error) {
            if (error instanceof TransactionError) throw error;
        }
        if (attempt < 14) await new Promise((resolve)=>setTimeout(resolve, 1500));
    }
    throw new TransactionError("Todavía no pude confirmar esta operación. Consultá la transacción antes de volver a enviarla.", hash, true);
}
async function runDeliveryAction(action, onSubmitted) {
    const current = (0, __TURBOPACK__imported__module__1502__1["d"])();
    if (!current) throw new TransactionError("Entrá a Trato para firmar.");
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    let response;
    try {
        response = await fetch(`${proxy.replace(/\/+$/, "")}/delivery/transaction`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${current.token}`,
                "Idempotency-Key": claveIdempotencia(action)
            },
            body: JSON.stringify(action),
            signal: AbortSignal.timeout(35_000)
        });
    } catch  {
        throw new TransactionError("No recibí respuesta del servidor. Actualizá la entrega y revisá el historial antes de volver a enviar.", undefined, true);
    }
    const body = await response.json().catch(()=>({}));
    const hash = knownHash(body.hash);
    if (hash && (response.ok || response.status >= 500)) {
        onSubmitted(hash);
        const confirmada = await confirmDelivery(hash);
        olvidarClave(action);
        return confirmada;
    }
    if (!response.ok) {
        throw new TransactionError(body.error?.message ?? "El servidor no aceptó la transacción.", hash);
    }
    throw new TransactionError("El servidor no devolvió un hash. Revisá el historial antes de volver a enviar.", undefined, true);
}
var __TURBOPACK__imported__module__77167__ = __turbopack_context__.i(77167);
// MERGED MODULE: [project]/src/lib/lote.ts [app-client] (ecmascript)
;
async function cobrarEnLote(ids, ejecutar, opciones = {}) {
    const resultados = [];
    const total = ids.length;
    for(let i = 0; i < ids.length; i += 1){
        const id = ids[i];
        let resultado;
        try {
            if (opciones.yaCobrada && await opciones.yaCobrada(id)) {
                resultado = {
                    id,
                    estado: "salteada",
                    mensaje: "Ya estaba cobrada."
                };
            } else {
                const { hash } = await ejecutar(id);
                resultado = {
                    id,
                    estado: "cobrada",
                    hash
                };
            }
        } catch (error) {
            const mensaje = error instanceof Error ? error.message : "Error desconocido.";
            const incierto = opciones.esIncierto ? opciones.esIncierto(error) : false;
            resultado = {
                id,
                estado: incierto ? "sin-confirmar" : "error",
                mensaje
            };
            resultados.push(resultado);
            opciones.alAvanzar?.(i + 1, total, resultado);
            if (incierto) return resultados;
            continue;
        }
        resultados.push(resultado);
        opciones.alAvanzar?.(i + 1, total, resultado);
    }
    return resultados;
}
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const PASOS_TOUR = [
    {
        selector: '[data-tour="precio"]',
        titulo: "La plata queda en el contrato",
        texto: "El cliente deposita y la plata queda acá, en el contrato, hasta que la entrega se hace. No pasa por la cuenta de nadie."
    },
    {
        selector: '[data-tour="reparto"]',
        titulo: "Cada uno con su parte",
        texto: "El reparto dice quién hizo qué y cuánto le toca. Cada socio cobra su parte por separado, sin depender de quien juntó la plata."
    },
    {
        selector: '[data-tour="registro"]',
        titulo: "Entregar y aprobar",
        texto: "Cada parte marca que entregó y el dueño aprueba. Esto queda en este navegador: el depósito habilita el cobro igual."
    },
    {
        selector: '[data-tour="acciones"]',
        titulo: "Cobrar y cerrar",
        texto: "Acá se firma cada paso: depositar, cobrar y cerrar. Con la entrega depositada, cada socio cobra su parte y el dueño cierra cuando están todas."
    }
];
const states = {
    Created: "Esperando depósito",
    Paid: "Depositada",
    Closed: "Cerrada",
    Refunded: "Reembolsada"
};
const name = (d)=>d.metadata_text || `Entrega #${d.id}`;
const short = (a)=>`${a.slice(0, 6)}…${a.slice(-5)}`;
const decimalPercent = (value)=>/^\d{1,3}(?:[.,]\d{1,2})?$/.test(value) ? Math.round(Number(value.replace(",", ".")) * 100) : 0;
const description = (error)=>error instanceof Error ? error.message : "Ocurrió un error.";
const noReview = {
    delivered: [],
    approved: false
};
const reviewKey = (id)=>`trato.proyectos.review.${__TURBOPACK__imported__module__15284__["z"]}.${id}`;
/**
 * La última lista que se vio, guardada en este navegador. La cadena tarda varios segundos en
 * contestar ocho entregas; con esto la pantalla abre con lo de la última visita y se refresca
 * atrás. Los cobros y depósitos igual se validan contra la cadena antes de firmar, así que una
 * fila vieja no puede mover plata: solo se ve un instante.
 */ const listaKey = (direccion)=>`trato.proyectos.lista.${__TURBOPACK__imported__module__15284__["z"]}.${direccion}`;
function leerLista(direccion) {
    try {
        const crudo = localStorage.getItem(listaKey(direccion));
        if (!crudo) return null;
        const datos = JSON.parse(crudo);
        return Array.isArray(datos?.filas) && datos.filas.length ? {
            filas: datos.filas,
            cuando: Number(datos.cuando) || 0
        } : null;
    } catch  {
        return null;
    }
}
function guardarLista(direccion, filas) {
    try {
        localStorage.setItem(listaKey(direccion), JSON.stringify({
            filas: filas.slice(0, 24),
            cuando: Date.now()
        }));
    } catch  {
    /* sin storage se abre con la cadena, como antes */ }
}
function readReview(id) {
    try {
        return JSON.parse(localStorage.getItem(reviewKey(id)) ?? "null") ?? noReview;
    } catch  {
        return noReview;
    }
}
/** El bloque mientras lee o actualiza: barras redondeadas en el lugar del contenido, la banda de luz
 *  cruzando. Violeta de la app, marcado, sin salirse de la paleta. */ function BarrasCargando({ etiqueta, filas = 3 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
        className: "pcard bloque-cargando barriendo",
        role: "status",
        "aria-label": etiqueta,
        children: Array.from({
            length: filas
        }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "sk-fila",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                        className: "sk sk-av"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                        className: "sk-grupo",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "sk sk-line",
                                style: {
                                    width: i === 1 ? "44%" : "68%"
                                }
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "sk sk-short"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                        className: "sk sk-amt"
                    })
                ]
            }, i))
    });
}
/** El monto grande del detalle: se toca y pasa de dólares a pesos, como en las tarjetas. */ function MontoFlip({ usdc, ars }) {
    const [enPesos, setEnPesos] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
        type: "button",
        className: "monto",
        "aria-pressed": enPesos,
        "aria-label": enPesos ? "Ver el monto en dólares" : "Ver el monto en pesos",
        onClick: ()=>setEnPesos((v)=>!v),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("strong", {
                className: enPesos ? "big entra-ars" : "big entra-usd",
                children: enPesos ? `$ ${(0, __TURBOPACK__imported__module__77167__["s"])((0, __TURBOPACK__imported__module__77167__["r"])(usdc), ars)}` : `$${usdc}`
            }, enPesos ? "ars" : "usd"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                className: "moneda",
                children: enPesos ? "ARS" : "USD"
            })
        ]
    });
}
function ProjectCard({ d, ars, onClick }) {
    // Tocar el monto lo pasa a pesos y lo vuelve a dólares. La moneda se dice al lado, sin otra línea.
    const [enPesos, setEnPesos] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
        className: "pcard project-row",
        role: "button",
        tabIndex: 0,
        onClick: onClick,
        onKeyDown: (e)=>{
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
            }
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "txt",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                className: "nm",
                                children: name(d)
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                className: "who",
                                children: [
                                    "#",
                                    d.id,
                                    " · ",
                                    d.splits.length,
                                    " en el reparto"
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                        className: d.status === "Paid" ? "chip ok" : "chip",
                        children: states[d.status] ?? d.status
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "fig",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                        type: "button",
                        className: "monto",
                        "aria-pressed": enPesos,
                        "aria-label": enPesos ? "Ver el monto en dólares" : "Ver el monto en pesos",
                        onClick: (e)=>{
                            e.stopPropagation();
                            setEnPesos((v)=>!v);
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: enPesos ? "big entra-ars" : "big entra-usd",
                                children: enPesos ? `$ ${(0, __TURBOPACK__imported__module__77167__["s"])((0, __TURBOPACK__imported__module__77167__["r"])(d.paid_out_usdc), ars)}` : `$${d.paid_out_usdc}`
                            }, enPesos ? "ars" : "usd"),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "moneda",
                                children: enPesos ? "ARS" : "USD"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                        className: "of",
                        children: [
                            "de ",
                            enPesos ? `$ ${(0, __TURBOPACK__imported__module__77167__["s"])((0, __TURBOPACK__imported__module__77167__["r"])(d.price_usdc), ars)}` : `$${d.price_usdc}`
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                className: "bar",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("i", {
                    style: {
                        width: `${d.claimed_pct}%`
                    }
                })
            })
        ]
    });
}
function ReputacionCard({ address }) {
    const [rep, setRep] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        let vivo = true;
        setRep(null);
        setError("");
        (0, __TURBOPACK__imported__module__15284__["$"])(address).then((r)=>{
            if (vivo) setRep(r);
        }).catch(()=>{
            if (vivo) setError("No pude leer la reputación de esta cuenta en la cadena.");
        });
        return ()=>{
            vivo = false;
        };
    }, [
        address
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("article", {
        className: "pcard",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                className: "head",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                    className: "txt",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                            className: "nm",
                            children: "Reputación del que arma el trato"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                            className: "who",
                            children: "Leída de la cadena, sin login. Se puede compartir con el cliente."
                        })
                    ]
                })
            }),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                className: "login-error",
                role: "alert",
                children: error
            }),
            !rep && !error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                className: "of",
                role: "status",
                children: "Leyendo…"
            }),
            rep && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__43476__["Fragment"], {
                children: [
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
                                        children: "cerradas"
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
                                        children: "clientes"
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                        className: "of",
                        children: [
                            rep.entregas,
                            " ",
                            rep.entregas === 1 ? "entrega creada" : "entregas creadas",
                            rep.desde ? ` · desde ${rep.desde}` : "",
                            "."
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__22016__["default"], {
                className: "link",
                href: `/reputacion/?cuenta=${address}`,
                children: "Ver la constancia pública"
            })
        ]
    });
}
function NewDelivery({ account, busy, cancel, create }) {
    const other = __TURBOPACK__imported__module__1502__["H"].find((a)=>a.id !== account.id);
    const { ars } = (0, __TURBOPACK__imported__module__77167__["I"])();
    const [title, setTitle] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [price, setPrice] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [splits, setSplits] = (0, __TURBOPACK__imported__module__71645__["useState"])([
        {
            address: account.direccion,
            pct: "60"
        },
        {
            address: "",
            pct: "40"
        }
    ]);
    const [validation, setValidation] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    function submit(e) {
        e.preventDefault();
        const next = splits.map((s)=>({
                address: s.address.trim().toUpperCase(),
                bps: decimalPercent(s.pct)
            }));
        if (new TextEncoder().encode(title.trim()).length > 32) return setValidation("El título no puede superar 32 bytes.");
        if (next.some((s)=>!/^G[A-Z2-7]{55}$/.test(s.address) || s.bps <= 0) || new Set(next.map((s)=>s.address)).size !== next.length || next.reduce((n, s)=>n + s.bps, 0) !== 10_000) {
            return setValidation("Ingresá cuentas distintas y porcentajes positivos que sumen 100%.");
        }
        setValidation("");
        create({
            action: "create_delivery",
            title: title.trim(),
            price: price.trim(),
            splits: next
        });
    }
    const enPesos = (0, __TURBOPACK__imported__module__77167__["r"])(price);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("form", {
        className: "pcard project-forms",
        onSubmit: submit,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                className: "nm",
                children: "Nueva entrega"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("label", {
                className: "field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                        children: "Nombre de la entrega"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                        required: true,
                        maxLength: 32,
                        value: title,
                        onChange: (e)=>setTitle(e.target.value)
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("label", {
                className: "field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                        children: "Precio"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                        required: true,
                        inputMode: "decimal",
                        placeholder: "0,01",
                        value: price,
                        onChange: (e)=>setPrice(e.target.value)
                    }),
                    enPesos > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                        className: "ars",
                        children: [
                            "≈ $ ",
                            (0, __TURBOPACK__imported__module__77167__["s"])(enPesos, ars),
                            " ARS"
                        ]
                    }) : null
                ]
            }),
            splits.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                    className: "project-split-fields",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("label", {
                            className: "field",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                    children: [
                                        "Cuenta ",
                                        i + 1
                                    ]
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                                    required: true,
                                    className: "mono",
                                    value: s.address,
                                    placeholder: "Dirección de cuenta",
                                    onChange: (e)=>setSplits((all)=>all.map((x, j)=>j === i ? {
                                                    ...x,
                                                    address: e.target.value
                                                } : x))
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("label", {
                            className: "field",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                    children: "Porcentaje"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                                    required: true,
                                    inputMode: "decimal",
                                    value: s.pct,
                                    onChange: (e)=>setSplits((all)=>all.map((x, j)=>j === i ? {
                                                    ...x,
                                                    pct: e.target.value
                                                } : x))
                                })
                            ]
                        })
                    ]
                }, i)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "project-links",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                        type: "button",
                        className: "link",
                        disabled: busy || splits.length > 9,
                        onClick: ()=>setSplits([
                                ...splits,
                                {
                                    address: "",
                                    pct: ""
                                }
                            ]),
                        children: "Agregar parte"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                        type: "button",
                        className: "link",
                        disabled: busy || splits.length < 2,
                        onClick: ()=>setSplits(splits.slice(0, -1)),
                        children: "Quitar última"
                    }),
                    splits.length === 2 && !splits[1].address && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                        type: "button",
                        className: "link",
                        disabled: busy,
                        onClick: ()=>setSplits([
                                splits[0],
                                {
                                    ...splits[1],
                                    address: other.direccion
                                }
                            ]),
                        children: [
                            "Usar ",
                            other.nombre,
                            " para la otra parte"
                        ]
                    })
                ]
            }),
            validation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                role: "alert",
                className: "login-error",
                children: validation
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                type: "submit",
                className: "primary-btn",
                disabled: busy,
                children: "Crear la entrega"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                type: "button",
                className: "link",
                disabled: busy,
                onClick: cancel,
                children: "Cancelar"
            })
        ]
    });
}
function ProjectWorkspace({ account }) {
    const [rol, setRol] = useRol();
    const { ars } = (0, __TURBOPACK__imported__module__77167__["I"])();
    const [onboarding, setOnboarding] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [tour, setTour] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [rows, setRows] = (0, __TURBOPACK__imported__module__71645__["useState"])([]);
    const [listing, setListing] = (0, __TURBOPACK__imported__module__71645__["useState"])(true);
    const [grupoActivo, setGrupoActivo] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const pillsRef = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    const [hayMasPills, setHayMasPills] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [refrescando, setRefrescando] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [listError, setListError] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [detail, setDetail] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [detailError, setDetailError] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [claimed, setClaimed] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [deliveryId, setDeliveryId] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [create, setCreate] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [review, setReview] = (0, __TURBOPACK__imported__module__71645__["useState"])(noReview);
    const [reviewMessage, setReviewMessage] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [confirmation, setConfirmation] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [version, setVersion] = (0, __TURBOPACK__imported__module__71645__["useState"])(0);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [cobrables, setCobrables] = (0, __TURBOPACK__imported__module__71645__["useState"])([]);
    const [lote, setLote] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [copiado, setCopiado] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const lock = (0, __TURBOPACK__imported__module__71645__["useRef"])(false);
    const findRef = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    const [tx, setTx] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const pendingAction = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        if (rol === null) setOnboarding(true);
    }, [
        rol
    ]);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const value = Number(new URLSearchParams(location.search).get("entrega"));
        if (Number.isSafeInteger(value) && value > 0) setSelected(value);
    }, []);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        let current = true;
        const cache = leerLista(account.direccion);
        if (cache) {
            setRows(cache.filas);
            setListing(false);
            setRefrescando(true);
        } else {
            setListing(true);
            setRefrescando(false);
        }
        setListError("");
        (async ()=>{
            const owners = await Promise.allSettled(__TURBOPACK__imported__module__1502__["H"].map((a)=>(0, __TURBOPACK__imported__module__15284__["P"])(a.direccion)));
            const ids = [
                ...new Set(owners.flatMap((result)=>result.status === "fulfilled" ? result.value : []))
            ].sort((a, b)=>b - a);
            const batch = [];
            for(let i = 0; i < ids.length && current; i += 8)batch.push(...await Promise.allSettled(ids.slice(i, i + 8).map(__TURBOPACK__imported__module__15284__["L"])));
            if (!current) return;
            const filas = batch.flatMap((r)=>r.status === "fulfilled" ? [
                    r.value
                ] : []).filter((d)=>d.owner === account.direccion || d.payer === account.direccion || d.splits.some((s)=>s.collaborator === account.direccion));
            setRows(filas);
            setListing(false);
            setRefrescando(false);
            guardarLista(account.direccion, filas);
            // El tour del jurado se abre solo la primera vez, sobre una entrega pendiente: los pasos
            // hablan del contrato y del reparto, y eso se ve en la ficha.
            // El tour no se abre encima del onboarding: primero se elige el rol, después el recorrido.
            if (!tourVisto() && leerRol() !== null && !new URLSearchParams(location.search).get("entrega")) {
                const pendiente = filas.find((d)=>d.status === "Created");
                if (pendiente) {
                    show(pendiente.id);
                    window.setTimeout(()=>setTour(true), 700);
                }
            }
            if (owners.some((r)=>r.status === "rejected") || batch.some((r)=>r.status === "rejected")) setListError("No pude leer parte de la lista. Podés actualizar o abrir una entrega por número.");
            // Lo que se puede cobrar de una: entregas depositadas donde esta cuenta está en el reparto y
            // todavía no cobró. Se pregunta a la cadena, no al navegador.
            const candidatas = filas.filter((d)=>d.status === "Paid" && d.splits.some((s)=>s.collaborator === account.direccion)).slice(0, 10);
            if (!candidatas.length) {
                if (current) setCobrables([]);
                return;
            }
            const estados = await Promise.allSettled(candidatas.map((d)=>(0, __TURBOPACK__imported__module__15284__["y"])(d.id, account.direccion)));
            if (!current) return;
            setCobrables(candidatas.filter((_, i)=>estados[i].status === "fulfilled" && estados[i].value === false).map((d)=>d.id));
        })();
        return ()=>{
            current = false;
        };
    }, [
        account.direccion,
        version
    ]);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        let current = true;
        setDetail(null);
        setClaimed(null);
        setDetailError("");
        setReviewMessage("");
        setCopiado("");
        if (!selected) return;
        setReview(readReview(selected));
        (0, __TURBOPACK__imported__module__15284__["L"])(selected).then(async (d)=>{
            if (!current) return;
            setDetail(d);
            if (d.status === "Paid" && d.splits.some((s)=>s.collaborator === account.direccion)) {
                try {
                    const has = await (0, __TURBOPACK__imported__module__15284__["y"])(d.id, account.direccion);
                    if (current) setClaimed(has);
                } catch  {
                    if (current) setDetailError("No pude comprobar si tu parte ya fue cobrada. Actualizá antes de cobrar.");
                }
            }
        }).catch(()=>{
            if (current) setDetailError("No pude leer esa entrega. Revisá el número o actualizá.");
        });
        return ()=>{
            current = false;
        };
    }, [
        selected,
        version,
        account.direccion
    ]);
    function show(id) {
        setSelected(id);
        setConfirmation(null);
        setCreate(false);
        const url = new URL(location.href);
        if (id) url.searchParams.set("entrega", String(id));
        else url.searchParams.delete("entrega");
        history.replaceState(null, "", url);
    }
    function changeReview(value) {
        if (!detail) return;
        try {
            localStorage.setItem(reviewKey(detail.id), JSON.stringify(value));
            setReview(value);
            setReviewMessage(value.approved ? "Aprobación guardada en este navegador." : "Entrega marcada en este navegador.");
        } catch  {
            setReviewMessage("El navegador no permitió guardar el cambio.");
        }
    }
    function complete(hash, value, action) {
        setTx({
            text: "Confirmada.",
            hash
        });
        setVersion((v)=>v + 1);
        if (action?.action === "create_delivery" && Number.isSafeInteger(Number(value)) && Number(value) > 0) show(Number(value));
    }
    async function run(action) {
        if (lock.current) return;
        lock.current = true;
        pendingAction.current = action;
        setBusy(true);
        setConfirmation(null);
        setTx({
            text: "Preparando la transacción…"
        });
        try {
            const result = await runDeliveryAction(action, (hash)=>setTx({
                    text: "Recibida. Esperando la confirmación…",
                    hash
                }));
            complete(result.hash, result.value, action);
        } catch (error) {
            const extra = error instanceof TransactionError ? error : null;
            setTx({
                text: description(error),
                hash: extra?.hash,
                uncertain: extra?.uncertain,
                error: true
            });
            setVersion((v)=>v + 1);
        } finally{
            lock.current = false;
            setBusy(false);
        }
    }
    async function verify(hash) {
        if (lock.current) return;
        lock.current = true;
        setBusy(true);
        try {
            const result = await confirmDelivery(hash);
            complete(result.hash, result.value, pendingAction.current);
        } catch (error) {
            setTx({
                text: description(error),
                hash,
                uncertain: error instanceof TransactionError && error.uncertain,
                error: true
            });
        } finally{
            lock.current = false;
            setBusy(false);
        }
    }
    async function cobrarTodo() {
        if (lock.current || !cobrables.length) return;
        lock.current = true;
        setBusy(true);
        setConfirmation(null);
        setLote({
            total: cobrables.length,
            hecho: 0
        });
        setTx({
            text: `Cobrando ${cobrables.length} ${cobrables.length === 1 ? "entrega" : "entregas"} en orden…`
        });
        try {
            const resultados = await cobrarEnLote(cobrables, async (id)=>{
                const r = await runDeliveryAction({
                    action: "claim",
                    id
                }, (hash)=>setTx({
                        text: `Cobrando la entrega #${id}…`,
                        hash
                    }));
                return {
                    hash: r.hash
                };
            }, {
                yaCobrada: (id)=>(0, __TURBOPACK__imported__module__15284__["y"])(id, account.direccion),
                esIncierto: (error)=>error instanceof TransactionError && error.uncertain,
                alAvanzar: (hecho, total)=>setLote({
                        total,
                        hecho
                    })
            });
            const cobradas = resultados.filter((r)=>r.estado === "cobrada");
            const fallas = resultados.filter((r)=>r.estado === "error" || r.estado === "sin-confirmar");
            setTx({
                text: cobradas.length ? `${cobradas.length} de ${resultados.length} cobradas${fallas.length ? ` · ${fallas.length} sin cobrar: ${fallas[0].mensaje ?? ""}` : "."}` : `No se cobró ninguna: ${fallas[0]?.mensaje ?? "no había nada pendiente"}.`,
                hash: cobradas[cobradas.length - 1]?.hash,
                error: cobradas.length === 0,
                uncertain: resultados.some((r)=>r.estado === "sin-confirmar")
            });
        } finally{
            setLote(null);
            lock.current = false;
            setBusy(false);
            setVersion((v)=>v + 1);
        }
    }
    async function copiarEnlace(id) {
        const base = ("TURBOPACK compile-time value", "/trato/app") ?? "";
        const enlace = `${location.origin}${base}/proyectos/?entrega=${id}`;
        try {
            await navigator.clipboard.writeText(enlace);
            setCopiado("Enlace copiado. Se lo podés pasar a quien paga.");
        } catch  {
            setCopiado(enlace);
        }
    }
    const final = (d)=>d.status === "Closed" || d.status === "Refunded";
    const owner = detail?.owner === account.direccion;
    const share = detail?.splits.find((s)=>s.collaborator === account.direccion);
    const stopped = busy || Boolean(tx?.uncertain);
    const transaction = (action)=>{
        if (!detail || stopped) return;
        setConfirmation(action === "pay" ? {
            action,
            id: detail.id,
            expectedPrice: detail.price_raw
        } : {
            action,
            id: detail.id
        });
    };
    const grupos = [
        [
            "En el reparto",
            rows.filter((d)=>!final(d) && d.owner !== account.direccion && d.splits.some((s)=>s.collaborator === account.direccion))
        ],
        [
            "Administro los pagos",
            rows.filter((d)=>!final(d) && d.owner === account.direccion)
        ],
        [
            "Depósitos que hice",
            rows.filter((d)=>!final(d) && d.payer === account.direccion && d.owner !== account.direccion && !d.splits.some((s)=>s.collaborator === account.direccion))
        ],
        [
            "Cerradas o reembolsadas",
            rows.filter(final)
        ]
    ];
    const orden = rol === "cliente" ? [
        "Depósitos que hice",
        "En el reparto",
        "Administro los pagos",
        "Cerradas o reembolsadas"
    ] : [
        "Administro los pagos",
        "En el reparto",
        "Depósitos que hice",
        "Cerradas o reembolsadas"
    ];
    const gruposOrdenados = [
        ...grupos
    ].sort((a, b)=>orden.indexOf(a[0]) - orden.indexOf(b[0]));
    const gruposConItems = gruposOrdenados.filter(([, g])=>g.length > 0);
    const pillActiva = gruposConItems.some(([h])=>h === grupoActivo) ? grupoActivo : gruposConItems[0]?.[0] ?? null;
    // Aviso de que hay más pills: se muestra la sombra del borde mientras quede scroll a la derecha.
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const medir = ()=>{
            const el = pillsRef.current;
            if (!el) return;
            setHayMasPills(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
        };
        medir();
        window.addEventListener("resize", medir);
        return ()=>window.removeEventListener("resize", medir);
    }, [
        gruposConItems.length,
        listing
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
        className: "main project-live",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h1", {
                        className: "screen-title",
                        children: "Proyectos"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                        className: "screen-sub",
                        children: [
                            account.nombre,
                            " · ",
                            short(account.direccion),
                            rol ? ` · ${NOMBRE_ROL[rol]}` : ""
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "project-links rol-links",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                type: "button",
                                className: "link rol-link",
                                onClick: ()=>setOnboarding(true),
                                children: "Cambiar rol"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                type: "button",
                                className: "link rol-link",
                                onClick: ()=>{
                                    olvidarTour();
                                    setTour(true);
                                },
                                children: "Ayuda"
                            })
                        ]
                    })
                ]
            }),
            tx && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "pcard project-result",
                role: tx.error ? "alert" : "status",
                children: [
                    tx.text,
                    tx.hash && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("a", {
                        className: "link",
                        href: transactionLink(tx.hash),
                        target: "_blank",
                        rel: "noreferrer",
                        children: [
                            "Ver transacción · ",
                            short(tx.hash)
                        ]
                    }),
                    tx.hash && tx.uncertain && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                        className: "link",
                        disabled: busy,
                        onClick: ()=>void verify(tx.hash),
                        children: "Consultar confirmación"
                    }),
                    !tx.hash && tx.uncertain && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                        className: "link",
                        disabled: busy,
                        onClick: ()=>{
                            setVersion((v)=>v + 1);
                            setTx(null);
                        },
                        children: "Actualizar datos"
                    })
                ]
            }),
            lote && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "pcard lote",
                role: "status",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("strong", {
                        children: [
                            "Cobrando ",
                            lote.hecho,
                            " de ",
                            lote.total
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                        className: "bar",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("i", {
                            style: {
                                width: `${lote.total ? Math.round(lote.hecho / lote.total * 100) : 0}%`
                            }
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                        className: "of",
                        children: "Una firma por entrega: el contrato paga de a una cuenta. No cierres esta pantalla."
                    })
                ]
            }),
            create ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(NewDelivery, {
                account: account,
                busy: stopped,
                cancel: ()=>setCreate(false),
                create: (input)=>void run(input)
            }) : selected ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__43476__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "project-links",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                type: "button",
                                className: "link",
                                disabled: busy,
                                onClick: ()=>show(null),
                                children: "‹ Todos los proyectos"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: "link",
                                type: "button",
                                disabled: busy,
                                onClick: ()=>setVersion((v)=>v + 1),
                                children: "Actualizar"
                            })
                        ]
                    }),
                    detailError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                        className: "login-error",
                        role: "alert",
                        children: detailError
                    }),
                    !detail && !detailError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                        role: "status",
                        children: [
                            "Leyendo la entrega #",
                            selected,
                            "…"
                        ]
                    }),
                    detail && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__43476__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("article", {
                                className: "pcard",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "head",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "txt",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                                                        className: "nm",
                                                        children: name(detail)
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "who",
                                                        children: owner ? "Administrás el trato" : share ? "Estás en el reparto" : "Vista del trato"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "chip",
                                                children: states[detail.status] ?? detail.status
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                        className: "fig",
                                        "data-tour": "precio",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(MontoFlip, {
                                            usdc: detail.price_usdc,
                                            ars: ars
                                        })
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                        className: "of",
                                        children: [
                                            "Cobrado: $",
                                            detail.paid_out_usdc,
                                            " · ",
                                            detail.claimed_count,
                                            " de ",
                                            detail.splits.length,
                                            " cuentas"
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                        className: "bar",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("i", {
                                            style: {
                                                width: `${detail.claimed_pct}%`
                                            }
                                        })
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("ul", {
                                        className: "project-split-list",
                                        "data-tour": "reparto",
                                        children: detail.splits.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                        className: "mono",
                                                        title: s.collaborator,
                                                        children: s.collaborator === account.direccion ? "Vos" : short(s.collaborator)
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                                        children: [
                                                            s.pct,
                                                            "%"
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("strong", {
                                                        children: [
                                                            "$",
                                                            s.amount_usdc
                                                        ]
                                                    })
                                                ]
                                            }, s.collaborator))
                                    }),
                                    detail.payer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                        className: "of",
                                        children: [
                                            "Depositó: ",
                                            detail.payer === account.direccion ? "vos" : short(detail.payer)
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        "data-tour": "acciones",
                                        children: [
                                            detail.status === "Created" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                                type: "button",
                                                className: "primary-btn",
                                                disabled: stopped,
                                                onClick: ()=>transaction("pay"),
                                                children: rol === "cliente" ? `Pagar $${detail.price_usdc}` : owner ? "Depositar con mi cuenta" : `Depositar $${detail.price_usdc}`
                                            }),
                                            detail.status === "Created" && owner && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                                className: "of",
                                                children: "Podés depositar vos o pasarle el enlace a quien vaya a pagar."
                                            }),
                                            detail.status === "Created" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                                type: "button",
                                                className: "link",
                                                onClick: ()=>void copiarEnlace(detail.id),
                                                children: "Copiar enlace para pagar"
                                            }),
                                            copiado && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                                className: "of",
                                                role: "status",
                                                children: copiado
                                            }),
                                            detail.status === "Paid" && share && claimed === false && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                                type: "button",
                                                className: "primary-btn",
                                                disabled: stopped,
                                                onClick: ()=>transaction("claim"),
                                                children: "Cobrar mi parte"
                                            }),
                                            detail.status === "Paid" && share && claimed === true && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                                className: "of",
                                                children: "Tu parte ya fue cobrada."
                                            }),
                                            detail.status === "Paid" && share && claimed === null && !detailError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                                className: "of",
                                                children: "Consultando tu cobro…"
                                            }),
                                            detail.status === "Paid" && owner && detail.claimed_bps === 10000 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                                type: "button",
                                                className: "primary-btn",
                                                disabled: stopped,
                                                onClick: ()=>transaction("close"),
                                                children: "Cerrar entrega"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("details", {
                                        className: "tech",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("summary", {
                                                children: "Opciones técnicas"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                                className: "of",
                                                children: [
                                                    "Entrega #",
                                                    detail.id,
                                                    " · contrato ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                        className: "mono",
                                                        children: short(__TURBOPACK__imported__module__15284__["z"])
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                                className: "of",
                                                children: [
                                                    "Hash de metadata ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                                        className: "mono",
                                                        children: [
                                                            detail.metadata_hash.slice(0, 24),
                                                            "…"
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                                className: "link",
                                                href: __TURBOPACK__imported__module__15284__["_"],
                                                target: "_blank",
                                                rel: "noreferrer",
                                                children: "Ver contrato en el explorador"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            confirmation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                className: "pcard project-result",
                                "aria-label": "Confirmar operación",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("strong", {
                                        children: confirmation.action === "pay" ? `¿Depositar $${detail.price_usdc}?` : confirmation.action === "claim" ? "¿Cobrar tu parte de esta entrega?" : "¿Cerrar esta entrega?"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                        children: [
                                            "Se firma con ",
                                            account.nombre,
                                            ". No usa dinero real."
                                        ]
                                    }),
                                    confirmation.action === "pay" && owner && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                        children: "El depósito sale de la misma cuenta que creó la entrega."
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "project-links",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                                className: "primary-btn",
                                                type: "button",
                                                disabled: stopped,
                                                onClick: ()=>void run(confirmation),
                                                children: "Confirmar"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                                className: "link",
                                                type: "button",
                                                onClick: ()=>setConfirmation(null),
                                                children: "Cancelar"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            (owner || share) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(ReputacionCard, {
                                address: detail.owner
                            }),
                            (owner || share) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("article", {
                                className: "pcard",
                                "data-tour": "registro",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                                        className: "nm",
                                        children: "Entrega del trabajo · registro local"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                        className: "of",
                                        children: "Esto se guarda solo en este navegador. No se comparte ni cambia el contrato. El depósito habilita el cobro sin esperar esta aprobación."
                                    }),
                                    share && !review.delivered.includes(account.direccion) && !final(detail) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                        className: "link",
                                        type: "button",
                                        onClick: ()=>changeReview({
                                                delivered: [
                                                    ...review.delivered,
                                                    account.direccion
                                                ],
                                                approved: false
                                            }),
                                        children: "Marcar como entregada"
                                    }),
                                    review.delivered.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                        className: "of",
                                        children: [
                                            review.delivered.length,
                                            " ",
                                            review.delivered.length === 1 ? "parte marcada" : "partes marcadas",
                                            " como entregada",
                                            review.delivered.length === 1 ? "" : "s",
                                            " en este navegador."
                                        ]
                                    }),
                                    owner && review.delivered.length > 0 && !review.approved && !final(detail) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                        className: "link",
                                        type: "button",
                                        onClick: ()=>changeReview({
                                                ...review,
                                                approved: true
                                            }),
                                        children: "Aprobar en este navegador"
                                    }),
                                    review.approved && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                        className: "of",
                                        children: "Aprobada en este navegador."
                                    }),
                                    reviewMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                        role: "status",
                                        className: "of",
                                        children: reviewMessage
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__43476__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "project-links",
                        children: [
                            rol === "cliente" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: "primary-btn",
                                type: "button",
                                disabled: stopped,
                                onClick: ()=>{
                                    findRef.current?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "center"
                                    });
                                    findRef.current?.querySelector("input")?.focus();
                                },
                                children: "Pagar una entrega"
                            }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: "primary-btn",
                                type: "button",
                                disabled: stopped,
                                onClick: ()=>setCreate(true),
                                children: "Nueva entrega"
                            }),
                            cobrables.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                                className: "link cobrar-todo",
                                type: "button",
                                disabled: stopped,
                                onClick: ()=>void cobrarTodo(),
                                children: [
                                    "Cobrar todo (",
                                    cobrables.length,
                                    ")"
                                ]
                            }),
                            rol === "equipo" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: "link",
                                type: "button",
                                disabled: stopped,
                                onClick: ()=>{
                                    findRef.current?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "center"
                                    });
                                    findRef.current?.querySelector("input")?.focus();
                                },
                                children: "Pagar una entrega"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: "link",
                                type: "button",
                                disabled: busy,
                                onClick: ()=>setVersion((v)=>v + 1),
                                children: "Actualizar"
                            })
                        ]
                    }),
                    cobrables.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                        className: "of",
                        children: [
                            "Tenés ",
                            cobrables.length,
                            " ",
                            cobrables.length === 1 ? "cobro pendiente" : "cobros pendientes",
                            ": se firman de a uno, en orden."
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("form", {
                        ref: findRef,
                        className: "pcard project-find",
                        onSubmit: (e)=>{
                            e.preventDefault();
                            const id = Number(deliveryId);
                            if (Number.isSafeInteger(id) && id > 0) show(id);
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("label", {
                                className: "field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        children: "Número de entrega"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                                        type: "number",
                                        required: true,
                                        min: 1,
                                        step: 1,
                                        value: deliveryId,
                                        onChange: (e)=>setDeliveryId(e.target.value),
                                        placeholder: "Ej. 17"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                type: "submit",
                                className: "link",
                                disabled: busy,
                                children: "Abrir entrega"
                            })
                        ]
                    }),
                    listing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(BarrasCargando, {
                        etiqueta: "Leyendo proyectos"
                    }),
                    listError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                        className: "login-error",
                        role: "alert",
                        children: listError
                    }),
                    !listing && !listError && !rows.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                        className: "screen-sub",
                        children: "Todavía no aparecen entregas para tu cuenta. Podés abrir una por número."
                    }),
                    refrescando ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(BarrasCargando, {
                        etiqueta: "Actualizando",
                        filas: 2
                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__43476__["Fragment"], {
                        children: [
                            gruposConItems.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                className: hayMasPills ? "grupo-pills-wrap hay-mas" : "grupo-pills-wrap",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                    className: "grupo-pills",
                                    role: "tablist",
                                    "aria-label": "Grupos de proyectos",
                                    ref: pillsRef,
                                    onScroll: ()=>{
                                        const el = pillsRef.current;
                                        if (el) setHayMasPills(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
                                    },
                                    children: gruposConItems.map(([heading, group])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                                            type: "button",
                                            role: "tab",
                                            "aria-selected": heading === pillActiva,
                                            className: heading === pillActiva ? "grupo-pill on" : "grupo-pill",
                                            onClick: ()=>setGrupoActivo(heading),
                                            children: [
                                                heading,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: "n",
                                                    children: group.length
                                                })
                                            ]
                                        }, heading))
                                })
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                className: "project-lista",
                                children: gruposConItems.filter(([h])=>h === pillActiva).map(([heading, group])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("section", {
                                        className: "project-group",
                                        children: group.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(ProjectCard, {
                                                d: d,
                                                ars: ars,
                                                onClick: ()=>show(d.id)
                                            }, d.id))
                                    }, heading))
                            })
                        ]
                    })
                ]
            }),
            onboarding && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Onboarding, {
                actual: rol,
                onDone: ()=>setOnboarding(false)
            }),
            tour && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Tour, {
                pasos: PASOS_TOUR,
                onDone: ()=>{
                    setTour(false);
                }
            })
        ]
    });
}
function Proyectos() {
    const account = (0, __TURBOPACK__imported__module__1502__["z"])();
    const [login, setLogin] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
        className: "app grad-page project-container",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__73761__["d"], {}),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("main", {
                className: "main",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                    className: "proy",
                    children: account ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(ProjectWorkspace, {
                        account: account
                    }, account.id) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "main project-live",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h1", {
                                className: "screen-title",
                                children: "Proyectos"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                className: "screen-sub",
                                children: "Entrá para ver tus entregas y firmar."
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: "primary-btn",
                                type: "button",
                                onClick: ()=>setLogin(true),
                                children: "Entrar a Trato"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__22016__["default"], {
                                href: "/",
                                className: "link",
                                children: "Volver a Inicio"
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__73761__["e"], {
                active: "proyectos"
            }),
            login && !account && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__71922__["f"], {
                onPick: ()=>setLogin(false)
            })
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    Proyectos
], 47841);
})]);