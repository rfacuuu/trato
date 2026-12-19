(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,33204,((__turbopack_context__) => {
"use strict";

// MERGED MODULE: [project]/src/components/shell.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__50765__ = __turbopack_context__.i(50765);
var __TURBOPACK__imported__module__67876__ = __turbopack_context__.i(67876);
var __TURBOPACK__imported__module__2567__ = __turbopack_context__.i(2567);
var __TURBOPACK__imported__module__22948__ = __turbopack_context__.i(22948);
// MERGED MODULE: [project]/src/lib/demo.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__47167__ = /*#__PURE__*/ __turbopack_context__.i(47167);
/**
 * The app draws its screens with OpenUI Gateway.
 *
 * There are three ways it gets a model, in this order:
 *  1. A proxy (NEXT_PUBLIC_GATEWAY_PROXY, a Cloudflare Worker in front of Gateway): the key lives in the
 *     Worker and never reaches the browser, so anyone who opens the page gets a live screen.
 *  2. A key the visitor pastes with the "modelo" button: it stays in this browser's localStorage and is
 *     sent straight to Gateway, which allows browser calls.
 *  3. With neither, the screens the model already wrote (src/lib/screens.json), so the page still works.
 */ var __TURBOPACK__imported__module__25121__ = __turbopack_context__.i(25121);
"use client";
;
const SCREENS = __TURBOPACK__imported__module__25121__["default"];
const KEY_STORAGE = "trato.openui.key";
const GATEWAY = __TURBOPACK__imported__module__47167__["default"].env.NEXT_PUBLIC_GATEWAY ?? "https://api.thesys.dev/v1";
const PROXY = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
const MODEL = __TURBOPACK__imported__module__47167__["default"].env.NEXT_PUBLIC_MODEL ?? "google/gemini-4-hydrogen-free";
function hasProxy() {
    return Boolean(PROXY);
}
function storedKey() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return window.localStorage.getItem(KEY_STORAGE) ?? "";
}
function saveKey(key) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (key.trim()) window.localStorage.setItem(KEY_STORAGE, key.trim());
    else window.localStorage.removeItem(KEY_STORAGE);
}
function normalize(text) {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function match(question) {
    const text = normalize(question);
    let best = SCREENS[0];
    let bestScore = 0;
    for (const screen of SCREENS){
        const score = screen.words.reduce((total, word)=>text.includes(normalize(word)) ? total + 1 : total, 0);
        if (score > bestScore) {
            best = screen;
            bestScore = score;
        }
    }
    return best;
}
function fallbackScreen(question) {
    return [
        `root = Sheet("Todavía no tengo esa pantalla", [note, steps], "Demo sin modelo conectado", "demo")`,
        `note = Note("Esta página viene con las pantallas que el modelo ya escribió para los tres ejemplos de abajo. Para cualquier otra pregunta hace falta conectar el modelo.", "warn")`,
        `steps = Steps("Qué podés hacer", ["Tocar uno de los tres ejemplos de arriba, que son pantallas generadas de verdad", "Conectar tu key de OpenUI Gateway con el botón Modelo, arriba a la derecha", "Leer el README del repo para regenerar estas pantallas con npm run screens"])`,
        `asked = Note("Preguntaste: ${question.replace(/["\\]/g, "").slice(0, 120)}", "info")`
    ].join("\n");
}
function endpoint() {
    return ("TURBOPACK compile-time truthy", 1) ? `${PROXY.replace(/\/+$/, "")}/chat/completions` : "TURBOPACK unreachable";
}
function headers() {
    const base = {
        "Content-Type": "application/json"
    };
    // Behind the proxy the key stays on the server: the browser never sees it.
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return base;
}
function body(question, system, stream) {
    return JSON.stringify({
        model: MODEL,
        temperature: 0.4,
        stream,
        messages: [
            {
                role: "system",
                content: system
            },
            {
                role: "user",
                content: question
            }
        ]
    });
}
function readDelta(payload) {
    try {
        const json = JSON.parse(payload);
        return json.choices?.[0]?.delta?.content ?? json.choices?.[0]?.message?.content ?? "";
    } catch  {
        return "";
    }
}
async function generateLive(question, system, onDelta) {
    if (!PROXY && !storedKey()) //TURBOPACK unreachable
    ;
    const response = await fetch(endpoint(), {
        method: "POST",
        headers: headers(),
        body: body(question, system, true)
    });
    if (!response.ok) {
        const detail = await response.text();
        throw new Error(`${response.status}: ${detail.slice(0, 200)}`);
    }
    const type = response.headers.get("content-type") ?? "";
    if (!response.body || !type.includes("text/event-stream")) {
        const data = await response.json();
        const full = data.choices?.[0]?.message?.content ?? "";
        if (full) onDelta?.(full);
        return full;
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let acc = "";
    for(;;){
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, {
            stream: true
        });
        let newline = buffer.indexOf("\n");
        while(newline >= 0){
            const line = buffer.slice(0, newline).trim();
            buffer = buffer.slice(newline + 1);
            if (line.startsWith("data:")) {
                const payload = line.slice(5).trim();
                if (payload && payload !== "[DONE]") {
                    const delta = readDelta(payload);
                    if (delta) {
                        acc += delta;
                        onDelta?.(acc);
                    }
                }
            }
            newline = buffer.indexOf("\n");
        }
    }
    return acc;
}
async function play(text, onChunk) {
    let index = 0;
    let acc = "";
    while(index < text.length){
        const step = 16 + Math.floor(Math.random() * 26);
        acc += text.slice(index, index + step);
        index += step;
        onChunk(acc);
        await new Promise((resolve)=>setTimeout(resolve, 12));
    }
}
// MERGED MODULE: [project]/src/lib/trato.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__47167__1 = __TURBOPACK__imported__module__47167__;
var __TURBOPACK__imported__module__13172__ = __turbopack_context__.i(13172);
;
const CONTRACT_ID = __TURBOPACK__imported__module__47167__1["default"].env.TRATO_CONTRACT_ID ?? "CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV";
const RPC_URL = __TURBOPACK__imported__module__47167__1["default"].env.STELLAR_RPC_URL ?? "https://soroban-testnet.stellar.org";
// Any existing account works as the simulation source: nothing is signed.
const READ_SOURCE = "GA5FZOIFXWIQJXAZBVHPJGQEZNXEQWIW6DB632RLAMPTBFV3Q6PWOLO3";
const EXPLORER_CONTRACT = `https://stellar.expert/explorer/testnet/contract/${CONTRACT_ID}`;
function usdc(stroops) {
    const value = Number(stroops) / 1e7;
    return value.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
function iso(seconds) {
    const n = Number(seconds ?? 0);
    if (!n) return null;
    return new Date(n * 1000).toISOString().replace("T", " ").replace(".000Z", " UTC");
}
function hex(bytes) {
    if (!bytes) return "";
    const data = bytes.data ?? bytes;
    if (!Array.isArray(data)) return "";
    return data.map((b)=>b.toString(16).padStart(2, "0")).join("");
}
async function readDelivery(id = 1) {
    const server = new __TURBOPACK__imported__module__13172__["rpc"].Server(RPC_URL);
    const contract = new __TURBOPACK__imported__module__13172__["Contract"](CONTRACT_ID);
    const account = new __TURBOPACK__imported__module__13172__["Account"](READ_SOURCE, "0");
    const tx = new __TURBOPACK__imported__module__13172__["TransactionBuilder"](account, {
        fee: "1000000",
        networkPassphrase: __TURBOPACK__imported__module__13172__["Networks"].TESTNET
    }).addOperation(contract.call("get_delivery", __TURBOPACK__imported__module__13172__["nativeToScVal"](id, {
        type: "u64"
    }))).setTimeout(30).build();
    const sim = await server.simulateTransaction(tx);
    if ("error" in sim && sim.error) throw new Error(String(sim.error));
    const result = sim.result;
    if (!result?.retval) throw new Error("the contract returned nothing for that delivery");
    const raw = __TURBOPACK__imported__module__13172__["scValToNative"](result.retval);
    const price = BigInt(String(raw.price ?? 0));
    const claimedBps = Number(raw.claimed_bps ?? 0);
    const status = Array.isArray(raw.status) ? String(raw.status[0]) : String(raw.status ?? "");
    return {
        id: Number(raw.id ?? id),
        status,
        contract: CONTRACT_ID,
        price_usdc: usdc(price),
        paid_out_usdc: usdc(String(raw.paid_out ?? 0)),
        claimed_bps: claimedBps,
        claimed_pct: Math.round(claimedBps / 100),
        claimed_count: Number(raw.claimed_count ?? 0),
        splits: (raw.splits ?? []).map((split)=>({
                collaborator: split.collaborator,
                bps: Number(split.bps),
                pct: Number(split.bps) / 100,
                amount_usdc: usdc(price * BigInt(split.bps) / 10000n)
            })),
        owner: String(raw.owner ?? ""),
        payer: raw.payer ? String(raw.payer) : null,
        created_at: iso(raw.created_at) ?? "-",
        paid_at: iso(raw.paid_at),
        closed_at: iso(raw.closed_at),
        metadata_hash: hex(raw.metadata_hash)
    };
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
const EXPLORER = `https://stellar.expert/explorer/testnet/contract/${CONTRACT_ID}`;
/** Same contract the server route used, assembled in the browser for the "bring your own key" path. */ async function systemPrompt() {
    const signatures = Object.entries(__TURBOPACK__imported__module__67876__["default"].components).map(([name, value])=>`${value.signature}\n  ${value.description}`).join("\n");
    let delivery = null;
    let deliveryError = null;
    try {
        delivery = await readDelivery(1);
    } catch (error) {
        deliveryError = error instanceof Error ? error.message : String(error);
    }
    return [
        __TURBOPACK__imported__module__22948__["f"].preamble ?? "",
        "## Components",
        signatures,
        "## Rules",
        ...__TURBOPACK__imported__module__22948__["f"].additionalRules,
        "## Examples",
        ...__TURBOPACK__imported__module__22948__["f"].examples,
        "## DATA",
        JSON.stringify({
            today: new Date().toISOString().slice(0, 10),
            network: "Stellar testnet",
            contract_id: CONTRACT_ID,
            delivery,
            delivery_error: deliveryError
        }, null, 2)
    ].join("\n\n");
}
function Shell() {
    const [turns, setTurns] = (0, __TURBOPACK__imported__module__71645__["useState"])([]);
    const [input, setInput] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [streamingId, setStreamingId] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [toast, setToast] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [keyOpen, setKeyOpen] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [keyDraft, setKeyDraft] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [hasKey, setHasKey] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [proxy] = (0, __TURBOPACK__imported__module__71645__["useState"])(hasProxy);
    const turnsRef = (0, __TURBOPACK__imported__module__71645__["useRef"])([]);
    const areaRef = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    const endRef = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    const askedRef = (0, __TURBOPACK__imported__module__71645__["useRef"])(false);
    const commit = (0, __TURBOPACK__imported__module__71645__["useCallback"])((next)=>{
        turnsRef.current = next;
        setTurns(next);
    }, []);
    const patch = (0, __TURBOPACK__imported__module__71645__["useCallback"])((id, update)=>{
        commit(turnsRef.current.map((turn)=>turn.id === id ? update(turn) : turn));
    }, [
        commit
    ]);
    const flash = (0, __TURBOPACK__imported__module__71645__["useCallback"])((message)=>{
        setToast(message);
        window.setTimeout(()=>setToast(null), 1800);
    }, []);
    const send = (0, __TURBOPACK__imported__module__71645__["useCallback"])(async (raw)=>{
        const text = raw.trim();
        if (!text || busy) return;
        const userTurn = {
            id: crypto.randomUUID(),
            role: "user",
            content: text
        };
        const agentTurn = {
            id: crypto.randomUUID(),
            role: "assistant",
            content: ""
        };
        commit([
            ...turnsRef.current,
            userTurn,
            agentTurn
        ]);
        setInput("");
        setBusy(true);
        setStreamingId(agentTurn.id);
        try {
            if (hasProxy() || storedKey()) {
                // Live: the model writes the screen and the renderer builds it as the answer streams in.
                try {
                    const program = await generateLive(text, await systemPrompt(), (soFar)=>patch(agentTurn.id, (turn)=>({
                                ...turn,
                                content: soFar
                            })));
                    if (!program.trim()) throw new Error("el modelo no devolvió una pantalla");
                } catch (error) {
                    const program = fallbackScreen(text);
                    patch(agentTurn.id, (turn)=>({
                            ...turn,
                            error: error instanceof Error ? error.message : String(error)
                        }));
                    await play(program, (soFar)=>patch(agentTurn.id, (turn)=>({
                                ...turn,
                                content: soFar
                            })));
                }
            } else {
                const screen = match(text);
                const score = screen.words.filter((word)=>text.toLowerCase().includes(word)).length;
                const program = score > 0 ? screen.program : fallbackScreen(text);
                await play(program.trim(), (soFar)=>patch(agentTurn.id, (turn)=>({
                            ...turn,
                            content: soFar
                        })));
            }
        } finally{
            setBusy(false);
            setStreamingId(null);
        }
    }, [
        busy,
        commit,
        patch
    ]);
    const onAction = (0, __TURBOPACK__imported__module__71645__["useCallback"])((event)=>{
        const action = event;
        if (action.type === "Copy" && action.params?.text) {
            void navigator.clipboard.writeText(String(action.params.text));
            flash("Copiado");
            return;
        }
        if (action.type === "open_url" && action.params?.url) {
            window.open(String(action.params.url), "_blank", "noopener");
            return;
        }
        const follow = action.humanFriendlyMessage ?? action.params?.message;
        if (action.type === "continue_conversation" && follow) void send(follow);
    }, [
        flash,
        send
    ]);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        setHasKey(Boolean(storedKey()));
        if (askedRef.current) return;
        const asked = new URLSearchParams(window.location.search).get("ask");
        if (!asked) return;
        askedRef.current = true;
        void send(asked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        endRef.current?.scrollIntoView({
            block: "end"
        });
    }, [
        turns
    ]);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const area = areaRef.current;
        if (!area) return;
        area.style.height = "auto";
        area.style.height = `${Math.min(area.scrollHeight, 148)}px`;
    }, [
        input
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__43476__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "app",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("header", {
                        className: "topbar",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                className: "brand",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "brand-mark"
                                    }),
                                    "Trato"
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "pill live",
                                children: "testnet"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "spacer"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: proxy || hasKey ? "pill key on" : "pill key",
                                onClick: ()=>setKeyOpen((open)=>!open),
                                children: proxy || hasKey ? "modelo conectado" : "modelo"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("a", {
                                className: "mono",
                                href: EXPLORER,
                                target: "_blank",
                                rel: "noopener",
                                children: [
                                    CONTRACT_ID.slice(0, 5),
                                    "…",
                                    CONTRACT_ID.slice(-5)
                                ]
                            })
                        ]
                    }),
                    keyOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "keypanel",
                        children: [
                            proxy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                children: [
                                    "El modelo ya está conectado: esta página pide las pantallas a OpenUI Gateway a través de un proxy que guarda la key del lado del servidor, así que la key nunca llega al navegador. Modelo:",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "mono",
                                        children: MODEL
                                    }),
                                    "."
                                ]
                            }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                children: "Cada pantalla la escribe el modelo en el momento. Sin una key conectada la página cae en las pantallas que ya quedaron guardadas, para no quedar en blanco. Pegá tu key de OpenUI Gateway y se genera todo en vivo: se guarda solo en este navegador."
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                className: "keyrow",
                                hidden: proxy,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                                        type: "password",
                                        value: keyDraft,
                                        placeholder: "sk-th-…",
                                        onChange: (event)=>setKeyDraft(event.target.value)
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                        className: "t-btn primary",
                                        onClick: ()=>{
                                            saveKey(keyDraft);
                                            setHasKey(Boolean(keyDraft.trim()));
                                            setKeyDraft("");
                                            setKeyOpen(false);
                                            flash(keyDraft.trim() ? "Key guardada en este navegador" : "Key borrada");
                                        },
                                        children: "Guardar"
                                    })
                                ]
                            })
                        ]
                    }) : null,
                    turns.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                        className: "empty",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("h1", {
                                children: [
                                    "Describe the deal.",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("br", {}),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("em", {
                                        children: "The screen draws itself."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                children: "Trato holds a delivery in USDC on Stellar: the client pays, the split stays on chain. Say the deal in your own words and OpenUI builds the sheet for it, with the exact call that puts it on chain."
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                className: "starters",
                                children: SCREENS.map((screen)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                                        className: "starter",
                                        onClick: ()=>void send(screen.prompt),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "k",
                                                children: screen.id
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                children: screen.prompt
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "s",
                                                children: screen.hint
                                            })
                                        ]
                                    }, screen.id))
                            })
                        ]
                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "transcript",
                        children: [
                            turns.map((turn)=>turn.role === "user" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                    className: "turn-user",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                        className: "bubble",
                                        children: turn.content
                                    })
                                }, turn.id) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                    className: "turn-agent",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                            className: "who",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: streamingId === turn.id ? "dot pulse" : "dot"
                                                }),
                                                streamingId === turn.id ? "drawing the screen" : "trato"
                                            ]
                                        }),
                                        turn.error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                            className: "t-error",
                                            children: [
                                                turn.error,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: "mono",
                                                    children: "se generó la pantalla de ejemplo; revisá la key del modelo"
                                                })
                                            ]
                                        }) : null,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__50765__["V"], {
                                            response: turn.content,
                                            library: __TURBOPACK__imported__module__2567__["f"],
                                            isStreaming: streamingId === turn.id,
                                            onAction: onAction
                                        })
                                    ]
                                }, turn.id)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                ref: endRef
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "composer-wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "composer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("textarea", {
                                ref: areaRef,
                                rows: 1,
                                value: input,
                                placeholder: "Le hice el branding a Café La Casona por 800 USDC, 60/40 con la ilustradora…",
                                onChange: (event)=>setInput(event.target.value),
                                onKeyDown: (event)=>{
                                    if (event.key === "Enter" && !event.shiftKey) {
                                        event.preventDefault();
                                        void send(input);
                                    }
                                }
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: "send",
                                disabled: busy || !input.trim(),
                                onClick: ()=>void send(input),
                                "aria-label": "Send",
                                children: "↑"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                        className: "hint",
                        children: "OpenUI Lang, rendered as it streams · Stellar testnet, read-only"
                    })
                ]
            }),
            toast ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                className: "toast",
                children: toast
            }) : null
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    Shell
], 33204);
}),67876,((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"root\":\"Sheet\",\"components\":{\"Sheet\":{\"signature\":\"Sheet(title: string, children: (Money | Split | Facts | Steps | Call | Note | Actions | Button)[], subtitle?: string, badge?: string)\",\"description\":\"The screen. Every answer is one Sheet: a title, the blocks that answer the question, and the buttons at the end. children is the list of blocks, in the order they read.\"},\"Money\":{\"signature\":\"Money(label: string, value: string, note?: string)\",\"description\":\"The headline amount of the screen. label says what it is (\\\"Price\\\", \\\"In escrow\\\", \\\"Paid out\\\"), value is the amount with the unit (\\\"800.00 USDC\\\"), note is optional small print (\\\"2 people on the split\\\").\"},\"Split\":{\"signature\":\"Split(title: string, children: Share[])\",\"description\":\"How the money divides between the people who did the work. Pass a title and the Share components in contract order; the bar is drawn from their percentages.\"},\"Share\":{\"signature\":\"Share(name: string, pct: string, amount: string)\",\"description\":\"One person's part of the split, used inside Split. name is the person or role (\\\"You\\\", \\\"Illustrator\\\"). pct is their share with a percent sign (\\\"60%\\\"). amount is their money with the unit (\\\"480.00 USDC\\\").\"},\"Facts\":{\"signature\":\"Facts(title: string, children: Row[])\",\"description\":\"A block of labelled facts: terms of the deal, timestamps, hashes, addresses. Pass a title and Row components.\"},\"Row\":{\"signature\":\"Row(label: string, value: string, note?: string)\",\"description\":\"One labelled fact, used inside Facts. label is the key (\\\"Due\\\", \\\"Metadata hash\\\"), value is the text, note is optional small print under it.\"},\"Steps\":{\"signature\":\"Steps(title: string, items: string[])\",\"description\":\"What has to happen next, in order. Pass a title and the steps as short plain sentences, one string each.\"},\"Call\":{\"signature\":\"Call(fn: string, contract: string, lines: string[])\",\"description\":\"The exact Stellar contract call this deal needs. fn is the contract function name (create_delivery, set_splits, pay, claim, close, refund). contract is the contract id. lines are the arguments, one per line as \\\"name: value\\\" strings, with the values exactly as they go on chain: integer stroops, basis points out of 10000, addresses, hex hash.\"},\"Note\":{\"signature\":\"Note(text: string, tone?: \\\"info\\\" | \\\"ok\\\" | \\\"warn\\\" | \\\"bad\\\")\",\"description\":\"One or two sentences of context or a caveat, when a fact alone is not enough. tone is info (default), ok, warn or bad.\"},\"Actions\":{\"signature\":\"Actions(children: Button[])\",\"description\":\"A row of buttons, last block of a Sheet.\"},\"Button\":{\"signature\":\"Button(label: string, action?: any, variant?: \\\"primary\\\" | \\\"secondary\\\" | \\\"ghost\\\")\",\"description\":\"A tap that does something. action is what fires: @ToAssistant(\\\"question\\\") to ask something, @Copy(text) to copy text, @OpenUrl(url) to open a link. variant is primary or secondary.\"}},\"actions\":{\"Copy\":{\"signature\":\"Copy(text: string)\",\"description\":\"Copy a piece of text to the clipboard.\"}},\"schema\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"type\":\"object\",\"properties\":{\"Sheet\":{\"$ref\":\"#/$defs/Sheet\"},\"Money\":{\"$ref\":\"#/$defs/Money\"},\"Split\":{\"$ref\":\"#/$defs/Split\"},\"Share\":{\"$ref\":\"#/$defs/Share\"},\"Facts\":{\"$ref\":\"#/$defs/Facts\"},\"Row\":{\"$ref\":\"#/$defs/Row\"},\"Steps\":{\"$ref\":\"#/$defs/Steps\"},\"Call\":{\"$ref\":\"#/$defs/Call\"},\"Note\":{\"$ref\":\"#/$defs/Note\"},\"Actions\":{\"$ref\":\"#/$defs/Actions\"},\"Button\":{\"$ref\":\"#/$defs/Button\"}},\"required\":[\"Sheet\",\"Money\",\"Split\",\"Share\",\"Facts\",\"Row\",\"Steps\",\"Call\",\"Note\",\"Actions\",\"Button\"],\"additionalProperties\":false,\"$defs\":{\"Sheet\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"children\":{\"type\":\"array\",\"items\":{\"anyOf\":[{\"$ref\":\"#/$defs/Money\"},{\"$ref\":\"#/$defs/Split\"},{\"$ref\":\"#/$defs/Facts\"},{\"$ref\":\"#/$defs/Steps\"},{\"$ref\":\"#/$defs/Call\"},{\"$ref\":\"#/$defs/Note\"},{\"$ref\":\"#/$defs/Actions\"},{\"$ref\":\"#/$defs/Button\"}]}},\"subtitle\":{\"type\":\"string\"},\"badge\":{\"type\":\"string\"}},\"required\":[\"title\",\"children\"],\"additionalProperties\":false,\"description\":\"The screen. Every answer is one Sheet: a title, the blocks that answer the question, and the buttons at the end. children is the list of blocks, in the order they read.\"},\"Money\":{\"type\":\"object\",\"properties\":{\"label\":{\"type\":\"string\"},\"value\":{\"type\":\"string\"},\"note\":{\"type\":\"string\"}},\"required\":[\"label\",\"value\"],\"additionalProperties\":false,\"description\":\"The headline amount of the screen. label says what it is (\\\"Price\\\", \\\"In escrow\\\", \\\"Paid out\\\"), value is the amount with the unit (\\\"800.00 USDC\\\"), note is optional small print (\\\"2 people on the split\\\").\"},\"Split\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"children\":{\"type\":\"array\",\"items\":{\"$ref\":\"#/$defs/Share\"}}},\"required\":[\"title\",\"children\"],\"additionalProperties\":false,\"description\":\"How the money divides between the people who did the work. Pass a title and the Share components in contract order; the bar is drawn from their percentages.\"},\"Share\":{\"type\":\"object\",\"properties\":{\"name\":{\"type\":\"string\"},\"pct\":{\"type\":\"string\"},\"amount\":{\"type\":\"string\"}},\"required\":[\"name\",\"pct\",\"amount\"],\"additionalProperties\":false,\"description\":\"One person's part of the split, used inside Split. name is the person or role (\\\"You\\\", \\\"Illustrator\\\"). pct is their share with a percent sign (\\\"60%\\\"). amount is their money with the unit (\\\"480.00 USDC\\\").\"},\"Facts\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"children\":{\"type\":\"array\",\"items\":{\"$ref\":\"#/$defs/Row\"}}},\"required\":[\"title\",\"children\"],\"additionalProperties\":false,\"description\":\"A block of labelled facts: terms of the deal, timestamps, hashes, addresses. Pass a title and Row components.\"},\"Row\":{\"type\":\"object\",\"properties\":{\"label\":{\"type\":\"string\"},\"value\":{\"type\":\"string\"},\"note\":{\"type\":\"string\"}},\"required\":[\"label\",\"value\"],\"additionalProperties\":false,\"description\":\"One labelled fact, used inside Facts. label is the key (\\\"Due\\\", \\\"Metadata hash\\\"), value is the text, note is optional small print under it.\"},\"Steps\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"items\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}}},\"required\":[\"title\",\"items\"],\"additionalProperties\":false,\"description\":\"What has to happen next, in order. Pass a title and the steps as short plain sentences, one string each.\"},\"Call\":{\"type\":\"object\",\"properties\":{\"fn\":{\"type\":\"string\"},\"contract\":{\"type\":\"string\"},\"lines\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}}},\"required\":[\"fn\",\"contract\",\"lines\"],\"additionalProperties\":false,\"description\":\"The exact Stellar contract call this deal needs. fn is the contract function name (create_delivery, set_splits, pay, claim, close, refund). contract is the contract id. lines are the arguments, one per line as \\\"name: value\\\" strings, with the values exactly as they go on chain: integer stroops, basis points out of 10000, addresses, hex hash.\"},\"Note\":{\"type\":\"object\",\"properties\":{\"text\":{\"type\":\"string\"},\"tone\":{\"type\":\"string\",\"enum\":[\"info\",\"ok\",\"warn\",\"bad\"]}},\"required\":[\"text\"],\"additionalProperties\":false,\"description\":\"One or two sentences of context or a caveat, when a fact alone is not enough. tone is info (default), ok, warn or bad.\"},\"Actions\":{\"type\":\"object\",\"properties\":{\"children\":{\"type\":\"array\",\"items\":{\"$ref\":\"#/$defs/Button\"}}},\"required\":[\"children\"],\"additionalProperties\":false,\"description\":\"A row of buttons, last block of a Sheet.\"},\"Button\":{\"type\":\"object\",\"properties\":{\"label\":{\"type\":\"string\"},\"action\":{},\"variant\":{\"type\":\"string\",\"enum\":[\"primary\",\"secondary\",\"ghost\"]}},\"required\":[\"label\"],\"additionalProperties\":false,\"description\":\"A tap that does something. action is what fires: @ToAssistant(\\\"question\\\") to ask something, @Copy(text) to copy text, @OpenUrl(url) to open a link. variant is primary or secondary.\"}},\"actions\":{\"Copy\":{\"description\":\"Copy a piece of text to the clipboard.\",\"params\":{\"type\":\"object\",\"properties\":{\"text\":{\"type\":\"string\"}},\"required\":[\"text\"],\"additionalProperties\":false}}}},\"id\":\"trato\",\"promptOptions\":{\"preamble\":\"You are the interface of Trato, an escrow for creative work on Stellar. People describe a deal in their own words and you answer with the screen of that deal. You never answer with paragraphs.\",\"additionalRules\":[\"Answer in OpenUI Lang only: no prose, no explanation, no code fences.\",\"Every answer starts with `root = Sheet(...)`.\",\"Use only values that appear in DATA. Never invent a person, an amount, a date, an address, a hash or a transaction.\",\"On chain, money is an integer of stroops with 7 decimals: 1500000000 stroops = 150.00 USDC. Always show USDC with two decimals.\",\"Basis points: 10000 is 100%, so 60% is 6000 and 40% is 4000.\",\"A Sheet has between 3 and 6 blocks and ends with Actions. Keep titles short.\",\"When someone describes a deal that is not on chain yet, badge is \\\"draft\\\" and Call holds the exact create_delivery arguments: price in stroops, splits in basis points in the same order as the Share blocks, and the metadata hash from DATA if there is one.\",\"When someone asks about the delivery that is live, badge is its status and every number comes from DATA.delivery.\",\"Write dates as YYYY-MM-DD and say today's date from DATA.today when a due date is implied.\",\"If DATA.delivery is null or DATA.delivery_error is set, say it in a Note with tone \\\"warn\\\" and never invent the delivery.\",\"Reply in the language the person wrote in.\"],\"examples\":[\"root = Sheet(\\\"Identidad visual · Café La Casona\\\", [money, split, terms, call, acts], \\\"Draft deal, nothing on chain yet\\\", \\\"draft\\\")\\nmoney = Money(\\\"Price\\\", \\\"800.00 USDC\\\", \\\"2 people on the split\\\")\\nsplit = Split(\\\"How it divides\\\", [s1, s2])\\ns1 = Share(\\\"You\\\", \\\"60%\\\", \\\"480.00 USDC\\\")\\ns2 = Share(\\\"Illustrator\\\", \\\"40%\\\", \\\"320.00 USDC\\\")\\nterms = Facts(\\\"Terms\\\", [t1, t2])\\nt1 = Row(\\\"Due\\\", \\\"2026-12-20\\\", \\\"Delivery date in the brief\\\")\\nt2 = Row(\\\"Brief\\\", \\\"Logo, palette and three posts for social\\\")\\ncall = Call(\\\"create_delivery\\\", \\\"CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\\\", [\\\"price: 8000000000\\\", \\\"splits: 6000 / 4000\\\", \\\"metadata_hash: 6a1646a8ba008057e107afd84fa2d1d6fb1c97d3dda60ae3cab3dac34cd5af98\\\"])\\nacts = Actions([b1, b2])\\nb1 = Button(\\\"Ajustar el reparto\\\", @ToAssistant(\\\"Quiero cambiar el reparto\\\"), \\\"secondary\\\")\\nb2 = Button(\\\"Abrir el contrato\\\", @OpenUrl(\\\"https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\\\"), \\\"ghost\\\")\",\"root = Sheet(\\\"Entrega #1\\\", [money, split, facts, note], \\\"Leída en vivo del contrato de Trato en testnet\\\", \\\"Closed\\\")\\nmoney = Money(\\\"En custodia\\\", \\\"150.00 USDC\\\", \\\"cobrado entero, 2 personas\\\")\\nsplit = Split(\\\"Reparto\\\", [s1, s2])\\ns1 = Share(\\\"Diseñadora\\\", \\\"60%\\\", \\\"90.00 USDC\\\")\\ns2 = Share(\\\"Ilustradora\\\", \\\"40%\\\", \\\"60.00 USDC\\\")\\nfacts = Facts(\\\"En cadena\\\", [f1, f2, f3])\\nf1 = Row(\\\"Estado\\\", \\\"Closed\\\", \\\"10000 de 10000 bps cobrados\\\")\\nf2 = Row(\\\"Pagó\\\", \\\"GD2W5E…HSKGCB\\\")\\nf3 = Row(\\\"Creada\\\", \\\"2026-12-16 23:30 UTC\\\")\\nnote = Note(\\\"El cliente pagó y las dos personas cobraron su parte. No queda nada en el contrato.\\\", \\\"ok\\\")\"]}}");
}),25121,((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "live",
        "prompt": "¿Cómo va la entrega 1?",
        "hint": "read the chain",
        "words": [
            "entrega",
            "como va",
            "estado",
            "contrato",
            "cadena",
            "testnet",
            "closed"
        ],
        "program": "root = Sheet(\"Entrega #1\", [money, split, facts, note, acts], \"En vivo · Stellar testnet\", \"Closed\")\nmoney = Money(\"Pagado\", \"150.00 USDC\", \"100% cobrado · 2 colaboradores\")\nsplit = Split(\"Reparto\", [s1, s2])\ns1 = Share(\"GCQGAB…VVXY57\", \"60%\", \"90.00 USDC\")\ns2 = Share(\"GCSOEM…53G4Q7\", \"40%\", \"60.00 USDC\")\nfacts = Facts(\"En cadena\", [f1, f2, f3, f4, f5])\nf1 = Row(\"Estado\", \"Closed\", \"10000 de 10000 bps cobrados\")\nf2 = Row(\"Pagó\", \"GD2W5E…HSKGCB\", \"2026-12-16 20:50:29 UTC\")\nf3 = Row(\"Creada\", \"2026-12-16 20:50:24 UTC\")\nf4 = Row(\"Cerrada\", \"2026-12-16 20:50:44 UTC\")\nf5 = Row(\"Dueño\", \"Facundo Romero\", \"GA5FZO…PWOLO3\")\nnote = Note(\"La entrega ya fue pagada y ambos colaboradores cobraron su parte. No queda saldo pendiente en el contrato.\", \"ok\")\nacts = Actions([b1, b2])\nb1 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"primary\")\nb2 = Button(\"Copiar contrato\", @Copy(\"CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"secondary\")"
    },
    {
        "id": "draft",
        "prompt": "Le hice la identidad visual a Café La Casona por 800 USDC. 60% para mí, 40% para la ilustradora. Entrego el 20 de diciembre.",
        "hint": "draft a deal",
        "words": [
            "identidad",
            "casona",
            "800",
            "borrador",
            "cliente",
            "ilustradora",
            "logo"
        ],
        "program": "root = Sheet(\"Identidad visual · Café La Casona\", [money, split, terms, call, acts], \"Borrador del trato, todavía no está en cadena\", \"draft\")\nmoney = Money(\"Precio\", \"800.00 USDC\", \"2 personas en el reparto\")\nsplit = Split(\"Cómo se reparte\", [s1, s2])\ns1 = Share(\"Vos (Facundo Romero)\", \"60%\", \"480.00 USDC\")\ns2 = Share(\"Ilustradora\", \"40%\", \"320.00 USDC\")\nterms = Facts(\"Términos\", [t1, t2, t3])\nt1 = Row(\"Entrega\", \"2026-12-20\", \"Hoy es 2026-12-17\")\nt2 = Row(\"Trabajo\", \"Identidad visual para Café La Casona\")\nt3 = Row(\"Red\", \"Stellar testnet\", \"USDC (demo asset, 7 decimals)\")\ncall = Call(\"create_delivery\", \"CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\", [\"price: 8000000000\", \"splits: 6000 / 4000\"])\nacts = Actions([b1, b2])\nb1 = Button(\"Ajustar el reparto\", @ToAssistant(\"Quiero cambiar el reparto de este trato\"), \"secondary\")\nb2 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"ghost\")"
    },
    {
        "id": "split",
        "prompt": "El cliente sumó tres piezas más al brief y ahora el trabajo vale 1200 USDC. ¿Cómo queda el reparto?",
        "hint": "change the deal",
        "words": [
            "piezas",
            "brief",
            "1200",
            "reparto",
            "cambio",
            "sumo",
            "alcance"
        ],
        "program": "root = Sheet(\"Nuevo acuerdo · +3 piezas\", [money, split, facts, call, acts], \"Borrador, todavía no está en cadena\", \"draft\")\nmoney = Money(\"Precio\", \"1200.00 USDC\", \"2 personas en el reparto\")\nsplit = Split(\"Reparto\", [s1, s2])\ns1 = Share(\"GCQGAB…VVXY57\", \"60%\", \"720.00 USDC\")\ns2 = Share(\"GCSOEM…53G4Q7\", \"40%\", \"480.00 USDC\")\nfacts = Facts(\"Detalles\", [f1, f2, f3])\nf1 = Row(\"Brief\", \"Tres piezas más sumadas al trabajo\")\nf2 = Row(\"Fecha\", \"2026-12-17\", \"Hoy, sin fecha de entrega definida\")\nf3 = Row(\"Red\", \"Stellar testnet\", \"USDC (7 decimales)\")\ncall = Call(\"create_delivery\", \"CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\", [\"price: 12000000000\", \"splits: 6000 / 4000\"])\nacts = Actions([b1, b2])\nb1 = Button(\"Ajustar el reparto\", @ToAssistant(\"Quiero cambiar los porcentajes del reparto\"), \"secondary\")\nb2 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"ghost\")"
    },
    {
        "id": "who",
        "prompt": "¿Quién cobró y cuánto?",
        "hint": "who got paid",
        "words": [
            "quien",
            "cobro",
            "cobre",
            "pago",
            "plata",
            "cuanto",
            "colaborador"
        ],
        "program": "root = Sheet(\"Cobros · Entrega #1\", [money, split, facts, note, acts], \"Leída en vivo en Stellar testnet\", \"Closed\")\nmoney = Money(\"Pagado\", \"150.00 USDC\", \"100% cobrado entre 2 cuentas\")\nsplit = Split(\"Quién cobró y cuánto\", [s1, s2])\ns1 = Share(\"GCQGAB…VVXY57\", \"60%\", \"90.00 USDC\")\ns2 = Share(\"GCSOEM…53G4Q7\", \"40%\", \"60.00 USDC\")\nfacts = Facts(\"En cadena\", [f1, f2, f3, f4])\nf1 = Row(\"Cobró 60% (6000 bps)\", \"GCQGABPJQ6QZ7SSEE46BBFJHZKFRNMMVL7DXONULVW4JF47CKKVVXY57\", \"90.00 USDC\")\nf2 = Row(\"Cobró 40% (4000 bps)\", \"GCSOEMMBR4OOWVNRRUUGLYYQ4Y7TD4HORNYJ7ZBTF475BS2QJZ53G4Q7\", \"60.00 USDC\")\nf3 = Row(\"Pagó\", \"GD2W5EX5RI573NY3WJBDMEMZU7K3VHIYZVR3UE3WOOIQTDADUPHSKGCB\", \"2026-12-16 20:50:29 UTC\")\nf4 = Row(\"Cerrada\", \"2026-12-16 20:50:44 UTC\", \"10000 de 10000 bps cobrados\")\nnote = Note(\"Las 2 cuentas del reparto ya cobraron su parte y no queda saldo en el contrato.\", \"ok\")\nacts = Actions([b1, b2])\nb1 = Button(\"Copiar contrato\", @Copy(\"CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"secondary\")\nb2 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"ghost\")"
    }
];
})]);