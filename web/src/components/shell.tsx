"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Renderer } from "@openuidev/react-lang";

import spec from "@/generated/spec.json";
import { library } from "@/lib/library";
import { promptOptions } from "@/lib/prompt-options";
import { fallbackScreen, generateLive, hasProxy, match, MODEL, play, saveKey, SCREENS, storedKey } from "@/lib/demo";
import { CONTRACT_ID, readDelivery } from "@/lib/trato";

type Turn = { id: string; role: "user" | "assistant"; content: string; error?: string };

const EXPLORER = `https://stellar.expert/explorer/testnet/contract/${CONTRACT_ID}`;

/** Same contract the server route used, assembled in the browser for the "bring your own key" path. */
async function systemPrompt(): Promise<string> {
  const signatures = Object.entries((spec as { components: Record<string, { signature: string; description: string }> }).components)
    .map(([name, value]) => `${value.signature}\n  ${value.description}`)
    .join("\n");
  let delivery: unknown = null;
  let deliveryError: string | null = null;
  try {
    delivery = await readDelivery(1);
  } catch (error) {
    deliveryError = error instanceof Error ? error.message : String(error);
  }
  return [
    promptOptions.preamble ?? "",
    "## Components",
    signatures,
    "## Rules",
    ...(promptOptions.additionalRules as string[]),
    "## Examples",
    ...(promptOptions.examples as string[]),
    "## DATA",
    JSON.stringify({ today: new Date().toISOString().slice(0, 10), network: "Stellar testnet", contract_id: CONTRACT_ID, delivery, delivery_error: deliveryError }, null, 2),
  ].join("\n\n");
}

export default function Shell() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [keyOpen, setKeyOpen] = useState(false);
  const [keyDraft, setKeyDraft] = useState("");
  const [hasKey, setHasKey] = useState(false);
  const [proxy] = useState(hasProxy);
  const turnsRef = useRef<Turn[]>([]);
  const areaRef = useRef<HTMLTextAreaElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const askedRef = useRef(false);

  const commit = useCallback((next: Turn[]) => {
    turnsRef.current = next;
    setTurns(next);
  }, []);

  const patch = useCallback(
    (id: string, update: (turn: Turn) => Turn) => {
      commit(turnsRef.current.map((turn) => (turn.id === id ? update(turn) : turn)));
    },
    [commit],
  );

  const flash = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 1800);
  }, []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;

      const userTurn: Turn = { id: crypto.randomUUID(), role: "user", content: text };
      const agentTurn: Turn = { id: crypto.randomUUID(), role: "assistant", content: "" };
      commit([...turnsRef.current, userTurn, agentTurn]);
      setInput("");
      setBusy(true);
      setStreamingId(agentTurn.id);

      try {
        if (hasProxy() || storedKey()) {
          // Live: the model writes the screen and the renderer builds it as the answer streams in.
          try {
            const program = await generateLive(text, await systemPrompt(), (soFar) =>
              patch(agentTurn.id, (turn) => ({ ...turn, content: soFar })),
            );
            if (!program.trim()) throw new Error("el modelo no devolvió una pantalla");
          } catch (error) {
            const program = fallbackScreen(text);
            patch(agentTurn.id, (turn) => ({ ...turn, error: error instanceof Error ? error.message : String(error) }));
            await play(program, (soFar) => patch(agentTurn.id, (turn) => ({ ...turn, content: soFar })));
          }
        } else {
          const screen = match(text);
          const score = screen.words.filter((word) => text.toLowerCase().includes(word)).length;
          const program = score > 0 ? screen.program : fallbackScreen(text);
          await play(program.trim(), (soFar) => patch(agentTurn.id, (turn) => ({ ...turn, content: soFar })));
        }
      } finally {
        setBusy(false);
        setStreamingId(null);
      }
    },
    [busy, commit, patch],
  );

  const onAction = useCallback(
    (event: unknown) => {
      const action = event as { type?: string; humanFriendlyMessage?: string; params?: Record<string, unknown> };
      if (action.type === "Copy" && action.params?.text) {
        void navigator.clipboard.writeText(String(action.params.text));
        flash("Copiado");
        return;
      }
      if (action.type === "open_url" && action.params?.url) {
        window.open(String(action.params.url), "_blank", "noopener");
        return;
      }
      const follow = action.humanFriendlyMessage ?? (action.params?.message as string | undefined);
      if (action.type === "continue_conversation" && follow) void send(follow);
    },
    [flash, send],
  );

  useEffect(() => {
    setHasKey(Boolean(storedKey()));
    if (askedRef.current) return;
    const asked = new URLSearchParams(window.location.search).get("ask");
    if (!asked) return;
    askedRef.current = true;
    void send(asked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [turns]);

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    area.style.height = "auto";
    area.style.height = `${Math.min(area.scrollHeight, 148)}px`;
  }, [input]);

  return (
    <>
      <div className="app">
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark" />
            Trato
          </div>
          <span className="pill live">testnet</span>
          <span className="spacer" />
          <button className={proxy || hasKey ? "pill key on" : "pill key"} onClick={() => setKeyOpen((open) => !open)}>
            {proxy || hasKey ? "modelo conectado" : "modelo"}
          </button>
          <a className="mono" href={EXPLORER} target="_blank" rel="noopener">
            {CONTRACT_ID.slice(0, 5)}…{CONTRACT_ID.slice(-5)}
          </a>
        </header>

        {keyOpen ? (
          <div className="keypanel">
            {proxy ? (
              <p>
                El modelo ya está conectado: esta página pide las pantallas a OpenUI Gateway a través de un proxy que
                guarda la key del lado del servidor, así que la key nunca llega al navegador. Modelo:{" "}
                <span className="mono">{MODEL}</span>.
              </p>
            ) : (
              <p>
                Cada pantalla la escribe el modelo en el momento. Sin una key conectada la página cae en las pantallas
                que ya quedaron guardadas, para no quedar en blanco. Pegá tu key de OpenUI Gateway y se genera todo en
                vivo: se guarda solo en este navegador.
              </p>
            )}
            <div className="keyrow" hidden={proxy}>
              <input
                type="password"
                value={keyDraft}
                placeholder="sk-th-…"
                onChange={(event) => setKeyDraft(event.target.value)}
              />
              <button
                className="t-btn primary"
                onClick={() => {
                  saveKey(keyDraft);
                  setHasKey(Boolean(keyDraft.trim()));
                  setKeyDraft("");
                  setKeyOpen(false);
                  flash(keyDraft.trim() ? "Key guardada en este navegador" : "Key borrada");
                }}
              >
                Guardar
              </button>
            </div>
          </div>
        ) : null}

        {turns.length === 0 ? (
          <section className="empty">
            <h1>
              Describe the deal.
              <br />
              <em>The screen draws itself.</em>
            </h1>
            <p>
              Trato holds a delivery in USDC on Stellar: the client pays, the split stays on chain. Say the deal in your own
              words and OpenUI builds the sheet for it, with the exact call that puts it on chain.
            </p>
            <div className="starters">
              {SCREENS.map((screen) => (
                <button key={screen.id} className="starter" onClick={() => void send(screen.prompt)}>
                  <span className="k">{screen.id}</span>
                  <span>{screen.prompt}</span>
                  <span className="s">{screen.hint}</span>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <div className="transcript">
            {turns.map((turn) =>
              turn.role === "user" ? (
                <div className="turn-user" key={turn.id}>
                  <div className="bubble">{turn.content}</div>
                </div>
              ) : (
                <div className="turn-agent" key={turn.id}>
                  <div className="who">
                    <span className={streamingId === turn.id ? "dot pulse" : "dot"} />
                    {streamingId === turn.id ? "drawing the screen" : "trato"}
                  </div>
                  {turn.error ? (
                    <div className="t-error">
                      {turn.error}
                      <span className="mono">se generó la pantalla de ejemplo; revisá la key del modelo</span>
                    </div>
                  ) : null}
                  <Renderer
                    response={turn.content}
                    library={library}
                    isStreaming={streamingId === turn.id}
                    onAction={onAction}
                  />
                </div>
              ),
            )}
            <div ref={endRef} />
          </div>
        )}
      </div>

      <div className="composer-wrap">
        <div className="composer">
          <textarea
            ref={areaRef}
            rows={1}
            value={input}
            placeholder="Le hice el branding a Café La Casona por 800 USDC, 60/40 con la ilustradora…"
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void send(input);
              }
            }}
          />
          <button className="send" disabled={busy || !input.trim()} onClick={() => void send(input)} aria-label="Send">
            ↑
          </button>
        </div>
        <div className="hint">OpenUI Lang, rendered as it streams · Stellar testnet, read-only</div>
      </div>

      {toast ? <div className="toast">{toast}</div> : null}
    </>
  );
}
