(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[47841,((__turbopack_context__) => {


// MERGED MODULE: [project]/src/app/proyectos/page.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
var __TURBOPACK__imported__module__22016__ = __turbopack_context__.i(22016);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__73761__ = __turbopack_context__.i(73761);
var __TURBOPACK__imported__module__71922__ = __turbopack_context__.i(71922);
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
            if (tx.status === "FAILED") throw new TransactionError("La transacción falló en Stellar testnet.", hash);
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
                Authorization: `Bearer ${current.token}`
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
        return confirmDelivery(hash);
    }
    if (!response.ok) {
        throw new TransactionError(body.error?.message ?? "El servidor no aceptó la transacción.", hash);
    }
    throw new TransactionError("El servidor no devolvió un hash. Revisá el historial antes de volver a enviar.", undefined, true);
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
function readReview(id) {
    try {
        return JSON.parse(localStorage.getItem(reviewKey(id)) ?? "null") ?? noReview;
    } catch  {
        return noReview;
    }
}
function ProjectCard({ d, onClick }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
        className: "pcard project-row",
        onClick: onClick,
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                        className: "big",
                        children: [
                            d.paid_out_usdc,
                            " ",
                            __TURBOPACK__imported__module__15284__["n"]
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                        className: "of",
                        children: [
                            "de ",
                            d.price_usdc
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
function NewDelivery({ account, busy, cancel, create }) {
    const other = __TURBOPACK__imported__module__1502__["H"].find((a)=>a.id !== account.id);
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
            return setValidation("Ingresá cuentas de Stellar distintas y porcentajes positivos que sumen 100%.");
        }
        setValidation("");
        create({
            action: "create_delivery",
            title: title.trim(),
            price: price.trim(),
            splits: next
        });
    }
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                        children: [
                            "Precio en ",
                            __TURBOPACK__imported__module__15284__["n"],
                            " de prueba"
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                        required: true,
                        inputMode: "decimal",
                        placeholder: "0,01",
                        value: price,
                        onChange: (e)=>setPrice(e.target.value)
                    })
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
                                    placeholder: "Dirección de Stellar",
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
                children: "Crear en Stellar testnet"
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
    const [rows, setRows] = (0, __TURBOPACK__imported__module__71645__["useState"])([]);
    const [listing, setListing] = (0, __TURBOPACK__imported__module__71645__["useState"])(true);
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
    const lock = (0, __TURBOPACK__imported__module__71645__["useRef"])(false);
    const [tx, setTx] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const pendingAction = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const value = Number(new URLSearchParams(location.search).get("entrega"));
        if (Number.isSafeInteger(value) && value > 0) setSelected(value);
    }, []);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        let current = true;
        setListing(true);
        setListError("");
        (async ()=>{
            const owners = await Promise.allSettled(__TURBOPACK__imported__module__1502__["H"].map((a)=>(0, __TURBOPACK__imported__module__15284__["P"])(a.direccion)));
            const ids = [
                ...new Set(owners.flatMap((result)=>result.status === "fulfilled" ? result.value : []))
            ].sort((a, b)=>b - a);
            const batch = [];
            for(let i = 0; i < ids.length && current; i += 8)batch.push(...await Promise.allSettled(ids.slice(i, i + 8).map(__TURBOPACK__imported__module__15284__["L"])));
            if (!current) return;
            setRows(batch.flatMap((r)=>r.status === "fulfilled" ? [
                    r.value
                ] : []).filter((d)=>d.owner === account.direccion || d.payer === account.direccion || d.splits.some((s)=>s.collaborator === account.direccion)));
            setListing(false);
            if (owners.some((r)=>r.status === "rejected") || batch.some((r)=>r.status === "rejected")) setListError("No pude leer parte de la lista de Stellar. Podés actualizar o abrir una entrega por número.");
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
            if (current) setDetailError("No pude leer esa entrega en Stellar testnet. Revisá el número o actualizá.");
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
            text: "Confirmada en Stellar testnet.",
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
            text: "Preparando la transacción en testnet…"
        });
        try {
            const result = await runDeliveryAction(action, (hash)=>setTx({
                    text: "Recibida. Esperando confirmación de Stellar testnet…",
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
        className: "main project-live",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                        className: "label",
                        children: [
                            "Stellar testnet · ",
                            __TURBOPACK__imported__module__15284__["n"],
                            " de prueba"
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h1", {
                        className: "screen-title",
                        children: "Proyectos"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                        className: "screen-sub",
                        children: [
                            account.nombre,
                            " · ",
                            short(account.direccion)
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
                        children: "Actualizar datos en Stellar"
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                        className: "who",
                                                        children: [
                                                            "Entrega #",
                                                            detail.id,
                                                            " · ",
                                                            owner ? "Administrás el trato" : share ? "Estás en el reparto" : "Vista del trato"
                                                        ]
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
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("strong", {
                                            className: "big",
                                            children: [
                                                detail.price_usdc,
                                                " ",
                                                __TURBOPACK__imported__module__15284__["n"]
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                        className: "of",
                                        children: [
                                            "Cobrado: ",
                                            detail.paid_out_usdc,
                                            " ",
                                            __TURBOPACK__imported__module__15284__["n"],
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
                                                            s.amount_usdc,
                                                            " ",
                                                            __TURBOPACK__imported__module__15284__["n"]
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
                                    detail.status === "Created" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                        type: "button",
                                        className: "primary-btn",
                                        disabled: stopped,
                                        onClick: ()=>transaction("pay"),
                                        children: owner ? "Depositar con mi cuenta" : `Depositar ${detail.price_usdc} ${__TURBOPACK__imported__module__15284__["n"]}`
                                    }),
                                    detail.status === "Created" && owner && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                        className: "of",
                                        children: "Podés depositar vos o pasarle el enlace a quien vaya a pagar."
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
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                        className: "link",
                                        href: __TURBOPACK__imported__module__15284__["_"],
                                        target: "_blank",
                                        rel: "noreferrer",
                                        children: "Ver contrato en el explorador"
                                    })
                                ]
                            }),
                            confirmation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                className: "pcard project-result",
                                "aria-label": "Confirmar operación",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("strong", {
                                        children: confirmation.action === "pay" ? `¿Depositar ${detail.price_usdc} ${__TURBOPACK__imported__module__15284__["n"]}?` : confirmation.action === "claim" ? "¿Cobrar tu parte de esta entrega?" : "¿Cerrar esta entrega?"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                        children: [
                                            "Se firma con ",
                                            account.nombre,
                                            " en testnet. No usa dinero real."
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
                            (owner || share) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("article", {
                                className: "pcard",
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: "primary-btn",
                                type: "button",
                                disabled: stopped,
                                onClick: ()=>setCreate(true),
                                children: "Nueva entrega"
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("form", {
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
                    listing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                        role: "status",
                        children: "Leyendo proyectos en Stellar testnet…"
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
                    [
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
                    ].map(([heading, group])=>group.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                            className: "project-group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                                    className: "label",
                                    children: heading
                                }),
                                group.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(ProjectCard, {
                                        d: d,
                                        onClick: ()=>show(d.id)
                                    }, d.id))
                            ]
                        }, heading))
                ]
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
                                children: "Entrá para ver tus entregas y firmar en Stellar testnet."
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