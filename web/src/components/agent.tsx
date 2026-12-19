"use client";

/** Agent mode: the chat where OpenUI draws each answer as it streams. */

import { Renderer } from "@openuidev/react-lang";
import LatticeLoader from "@/components/lattice-loader";
import Orb from "@/components/orb";
import { ArrowUp } from "@wonder-design/icons-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { library } from "@/lib/library";
import { useDemo } from "@/lib/demo-store";
import { cuentaActual } from "@/lib/accounts";
import { readDelivery, readOwnerDeliveries } from "@/lib/trato";
import { drawScreen } from "@/lib/screen";
import { correrAgente, type Paso } from "@/lib/agent/runtime";

type Turn = { id: string; role: "user" | "assistant"; content: string; error?: string; pasos?: Paso[]; hablado?: string };

export default function AgentView({
  pending,
  onConsumed,
}: {
  pending: string | null;
  onConsumed: () => void;
}) {
  const { proyectos } = useDemo();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "working" | "done" | "error">("idle");
  const [statusTurn, setStatusTurn] = useState<string | null>(null);
  // El orbe muestra el tiempo que lleva el turno, igual que el "Listo en X s" del final.
  const [segundos, setSegundos] = useState("0,0");
  const turnsRef = useRef<Turn[]>([]);
  // Cuándo arrancó cada turno del agente, para el contador del loader.
  const arranque = useRef<Record<string, number>>({});
  const areaRef = useRef<HTMLTextAreaElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (phase !== "working" || !statusTurn) return;
    const desde = arranque.current[statusTurn] ?? Date.now();
    const id = window.setInterval(() => {
      setSegundos(((Date.now() - desde) / 1000).toFixed(1).replace(".", ","));
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, statusTurn]);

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
      arranque.current[agentTurn.id] = Date.now();
      commit([...turnsRef.current, userTurn, agentTurn]);
      setInput("");
      setBusy(true);
      setPhase("working");
      setStatusTurn(agentTurn.id);
      setStreamingId(agentTurn.id);

      // Lo que el agente ya habló en los turnos anteriores es el contexto del modelo: la pantalla
      // que se dibujó no se le manda, porque es la forma de la respuesta, no la conversación.
      const historia = turnsRef.current
        .filter((turn) => !turn.error && turn.id !== agentTurn.id)
        .slice(-6)
        .map((turn) => ({ role: turn.role, content: turn.role === "assistant" ? turn.hablado ?? "" : turn.content }))
        .filter((turn) => turn.content.trim().length > 0);

      let hayPrograma = false;
      const salida = await correrAgente(text, historia, {
        onPaso: (paso) =>
          patch(agentTurn.id, (turn) => {
            // Un paso por herramienta: cuando la misma vuelve con su resultado, reemplaza al anterior.
            const previos = (turn.pasos ?? []).filter((previo) => previo.label !== paso.label);
            return { ...turn, pasos: [...previos, paso] };
          }),
        onPrograma: (programa) => {
          hayPrograma = true;
          patch(agentTurn.id, (turn) => ({ ...turn, content: programa }));
        },
      });
      patch(agentTurn.id, (turn) => ({ ...turn, hablado: salida.hablado }));

      let error: string | null = null;
      if (!hayPrograma) {
        // Sin modelo conectado el chat no se queda mudo: cae en la pantalla de siempre.
        error = await drawScreen(text, (soFar) => patch(agentTurn.id, (turn) => ({ ...turn, content: soFar })));
        if (error) patch(agentTurn.id, (turn) => ({ ...turn, error: error ?? undefined }));
      }

      setBusy(false);
      setStreamingId(null);
      setPhase(error ? "error" : "done");
      window.setTimeout(() => setPhase("idle"), 2600);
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

  // El chat se queda pegado abajo mientras la pantalla se va dibujando: el alto cambia con cada
  // delta y con cada tarjeta que entra, así que se sigue el crecimiento en vez de scrollear una vez.
  const transcriptRef = useRef<HTMLDivElement | null>(null);
  const hayTurnos = turns.length > 0;
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [turns]);
  useEffect(() => {
    const el = transcriptRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      endRef.current?.scrollIntoView({ block: "end" });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [hayTurnos]);

  const sendRef = useRef(send);
  sendRef.current = send;
  useEffect(() => {
    if (!pending) return;
    void sendRef.current(pending);
    onConsumed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending]);

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    area.style.height = "auto";
    area.style.height = `${Math.min(area.scrollHeight, 120)}px`;
  }, [input]);

  // Las sugerencias nombran entregas que existen de verdad: las de la cuenta, leídas del
  // contrato. Antes salían de los proyectos de ejemplo del navegador y podían nombrar un
  // trabajo que no está en la lista. Si la cuenta todavía no tiene ninguna, arrancan de cero.
  const [reales, setReales] = useState<{ id: number; nombre: string; estado: string }[]>([]);
  useEffect(() => {
    const cuenta = cuentaActual();
    if (!cuenta) return;
    let vivo = true;
    (async () => {
      const ids = (await readOwnerDeliveries(cuenta.direccion)).slice(-4).reverse();
      const vistas = await Promise.allSettled(ids.map((id) => readDelivery(id)));
      if (!vivo) return;
      setReales(
        vistas.flatMap((vista) =>
          vista.status === "fulfilled"
            ? [{ id: vista.value.id, nombre: vista.value.metadata_text || `Entrega #${vista.value.id}`, estado: vista.value.status }]
            : [],
        ),
      );
    })().catch(() => {});
    return () => {
      vivo = false;
    };
  }, []);

  const abiertas = reales.filter((entrega) => entrega.estado !== "Closed" && entrega.estado !== "Refunded");
  const primera = abiertas[0] ?? reales[0];
  const deEjemplo = proyectos.filter((proyecto) => proyecto.estado !== "cerrado")[0] ?? proyectos[0];
  const starters = primera
    ? [
        `¿Cómo va ${primera.nombre}?`,
        `¿Quién cobró en ${primera.nombre}?`,
        `El cliente de ${primera.nombre} sumó trabajo: ¿cómo queda el reparto?`,
        "¿Qué tengo para cobrar?",
      ]
    : deEjemplo
      ? [
          `¿Cómo va ${deEjemplo.nombre}?`,
          "¿Qué tengo para cobrar?",
          "¿Cómo reparto un trato entre tres?",
          "¿Qué necesito para crear un trato?",
        ]
      : [
          "Le hice la identidad visual a un café por 800 USDC, 60/40 con una ilustradora",
          "Somos tres en el proyecto: ¿cómo reparto?",
          "¿Qué pasa si el cliente no paga?",
          "¿Qué necesito para crear un trato?",
        ];

  return (
    <div className="agent">
      {turns.length === 0 ? (
        <div className="starters">
          {starters.map((texto) => (
            <button key={texto} className="starter" onClick={() => void send(texto)}>
              {texto}
            </button>
          ))}
        </div>
      ) : (
        <div className="transcript" ref={transcriptRef}>
          {turns.map((turn) =>
            turn.role === "user" ? (
              <div className="turn-user" key={turn.id}>
                <div className="bubble">{turn.content}</div>
              </div>
            ) : (
              <div className="turn-agent" key={turn.id}>
                {turn.id === statusTurn && phase !== "idle" ? (
                  <div className="agent-status">
                    {phase === "working" ? (
                      <Orb variant="B5" size={18} pill label={`Pensando ${segundos} s`} />
                    ) : (
                    <LatticeLoader
                      status={phase === "error" ? "error" : phase === "done" ? "done" : "working"}
                      label={turn.pasos?.length ? turn.pasos[turn.pasos.length - 1].label : "Pensando"}
                      doneLabel="✓ Listo en"
                      errorLabel="Falló a los"
                      pattern="orbit"
                      grid={3}
                      shape="square"
                      doneColor="#634ec1"
                      errorColor="#ef4444"
                      cellSize={4}
                      gap={1}
                      fontSize={15}
                      step={135}
                      idleOpacity={0.15}
                      glow={false}
                      glowColor=""
                      showTimer
                      since={arranque.current[turn.id]}
                      color="#a855f7"
                    />
                    )}
                  </div>
                ) : (
                  <div className="who">
                    <span className="dot" />
                    trato
                  </div>
                )}
                {turn.pasos?.length && (turn.id !== statusTurn || phase === "idle") ? (
                  <ul className="a-pasos">
                    {turn.pasos.map((paso, indice) => (
                      <li className={`a-paso ${paso.state}`} key={`${paso.label}-${indice}`}>
                        <span className="a-dot" />
                        <span>
                          {paso.label}
                          {paso.detail ? <span className="a-detail"> · {paso.detail}</span> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {turn.error ? (
                  <div className="t-error">
                    {turn.error}
                    <span className="mono">pantalla de ejemplo; revisá la key del modelo</span>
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
          <div ref={endRef} className="end-spacer" />
        </div>
      )}

      <div className="composer">
        <textarea
          ref={areaRef}
          rows={1}
          value={input}
          placeholder="Contá el trato con tus palabras: qué hiciste, para quién y cuánto cobrás…"
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              void send(input);
            }
          }}
        />
        <button className="send" disabled={busy || !input.trim()} onClick={() => void send(input)} aria-label="Enviar">
          <ArrowUp size={20} />
        </button>
      </div>

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  );
}
