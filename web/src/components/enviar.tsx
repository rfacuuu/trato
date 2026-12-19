"use client";

/** Enviar: the admin side. Price, who gets paid and how much, and the deal the model draws. */

import { ArrowUp, Close, Copy, Plus } from "@wonder-design/icons-react";
import { useEffect, useRef, useState } from "react";

import {
  actualizarInvitacion,
  anularInvitacion,
  aprobarInvitacion,
  crearInvitacion,
  estadosInvitaciones,
  linkWhatsapp,
  type Invitacion,
} from "@/lib/invites";

import SplitBar, { rampa, textoSobre } from "@/components/split-bar";
import { SheetView, useDrawer } from "@/components/sheet-view";
import { UsdcMark } from "@/components/marks";
import { hasProxy, storedKey } from "@/lib/demo";
import { TOKEN_SYMBOL } from "@/lib/trato";

const showAmount = (n: number) => `${n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${TOKEN_SYMBOL}`;
import { draftProgram } from "@/lib/compose";

type Part = { nombre: string; pct: string; inv?: Invitacion; creando?: boolean; error?: string; cambio?: boolean };

export default function Enviar({ onFollow }: { onFollow: (question: string) => void }) {
  const [work, setWork] = useState("");
  const [price, setPrice] = useState("");
  const [parts, setParts] = useState<Part[]>([
    { nombre: "", pct: "60" },
    { nombre: "", pct: "40" },
  ]);
  const [aviso, setAviso] = useState<string | null>(null);
  const drawer = useDrawer();
  const enviado = useRef<Record<string, string>>({});

  // El reparto sobrevive a cambiar de pantalla o recargar: los links ya emitidos no se pierden.
  useEffect(() => {
    try {
      const crudo = window.localStorage.getItem("trato:enviar");
      if (!crudo) return;
      const datos = JSON.parse(crudo) as { work?: string; price?: string; parts?: Part[] };
      if (datos.work) setWork(datos.work);
      if (datos.price) setPrice(datos.price);
      if (Array.isArray(datos.parts) && datos.parts.length) {
        setParts(datos.parts.map((part) => ({ nombre: part.nombre ?? "", pct: part.pct ?? "", inv: part.inv })));
      }
    } catch {
      /* si el navegador no deja leer, arranca vacío */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        "trato:enviar",
        JSON.stringify({ work, price, parts: parts.map(({ nombre, pct, inv }) => ({ nombre, pct, inv })) }),
      );
    } catch {
      /* sin almacenamiento, se pierde al recargar */
    }
  }, [work, price, parts]);

  const idsPendientes = parts
    .map((part) => part.inv)
    .filter((inv): inv is Invitacion => !!inv && inv.estado !== "aprobada")
    .map((inv) => inv.id)
    .join(",");

  // La persona invitada carga su dirección desde su propio link: acá hay que enterarse sola.
  useEffect(() => {
    if (!idsPendientes) return;
    let vivo = true;
    async function refrescar() {
      const nuevas = await estadosInvitaciones(idsPendientes.split(","));
      if (!vivo || !nuevas.length) return;
      setParts((current) =>
        current.map((part) => {
          if (!part.inv) return part;
          const cambio = nuevas.find((nueva) => nueva.id === part.inv?.id);
          if (!cambio) return part;
          return { ...part, inv: { ...part.inv, ...cambio } };
        }),
      );
    }
    void refrescar();
    const timer = window.setInterval(() => void refrescar(), 8000);
    const alVolver = () => {
      if (document.visibilityState === "visible") void refrescar();
    };
    document.addEventListener("visibilitychange", alVolver);
    window.addEventListener("focus", alVolver);
    return () => {
      vivo = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", alVolver);
      window.removeEventListener("focus", alVolver);
    };
  }, [idsPendientes]);

  const total = parts.reduce((sum, part) => sum + (Number(part.pct) || 0), 0);
  const tonos = rampa(parts.length);
  const aprobadas = parts.filter((part) => part.inv?.estado === "aprobada").length;
  const faltan = parts.length - aprobadas;
  const ready =
    work.trim().length > 0 &&
    Number(price) > 0 &&
    parts.length > 0 &&
    total === 100 &&
    faltan === 0 &&
    !drawer.streaming;

  function update(index: number, patch: Partial<Part>) {
    setParts((current) => current.map((part, at) => (at === index ? { ...part, ...patch } : part)));
  }

  function repartir(index: number, a: number, b: number) {
    setParts((current) =>
      current.map((part, at) => {
        if (at === index) return { ...part, pct: String(a) };
        if (at === index + 1) return { ...part, pct: String(b) };
        return part;
      }),
    );
  }

  // El invitado ve el porcentaje que hay guardado en el worker: si Facu lo corrige, se manda.
  useEffect(() => {
    const temporizador = window.setTimeout(() => {
      parts.forEach((part) => {
        if (!part.inv) return;
        const huella = `${part.nombre.trim()}|${part.pct}|${work.trim()}|${price}`;
        if (enviado.current[part.inv.id] === huella) return;
        enviado.current[part.inv.id] = huella;
        const id = part.inv.id;
        void actualizarInvitacion(id, {
          nombre: part.nombre.trim(),
          pct: Number(part.pct) || 0,
          trabajo: work.trim(),
          precio: price,
        })
          .then((nueva) => {
            setParts((actual) =>
              actual.map((fila) => (fila.inv?.id === nueva.id ? { ...fila, inv: { ...fila.inv, ...nueva }, cambio: true } : fila)),
            );
          })
          .catch(() => {
            delete enviado.current[id];
          });
      });
    }, 700);
    return () => window.clearTimeout(temporizador);
  }, [parts, work, price]);

  async function invitar(index: number) {
    const part = parts[index];
    if (!part.nombre.trim()) {
      update(index, { error: "Ponele un nombre primero" });
      return;
    }
    update(index, { creando: true, error: undefined });
    try {
      const inv = await crearInvitacion({
        trabajo: work.trim() || "un trato",
        precio: price || "0",
        moneda: TOKEN_SYMBOL,
        creador: "Facundo",
        persona: { nombre: part.nombre.trim(), pct: Number(part.pct) || 0 },
      });
      enviado.current[inv.id] = `${part.nombre.trim()}|${part.pct}|${work.trim()}|${price}`;
      update(index, { inv, creando: false, cambio: false });
    } catch (problema) {
      update(index, { creando: false, error: problema instanceof Error ? problema.message : "No pude crear la invitación" });
    }
  }

  async function aprobar(index: number) {
    const inv = parts[index].inv;
    if (!inv) return;
    try {
      const actualizada = await aprobarInvitacion(inv.id, true);
      update(index, { inv: { ...inv, ...actualizada }, cambio: false });
    } catch (problema) {
      update(index, { error: problema instanceof Error ? problema.message : "No pude aprobarla" });
    }
  }

  async function anular(index: number) {
    const inv = parts[index].inv;
    if (!inv) return;
    try {
      await anularInvitacion(inv.id);
      delete enviado.current[inv.id];
      update(index, { inv: undefined, cambio: false });
      setAviso("Link anulado");
      window.setTimeout(() => setAviso(null), 1600);
    } catch (problema) {
      update(index, { error: problema instanceof Error ? problema.message : "No pude anular el link" });
    }
  }

  function build() {
    if (!hasProxy() && !storedKey()) {
      void drawer.show(draftProgram({ work, price, parts: parts.map((p) => ({ wallet: p.inv?.direccion ?? "", pct: p.pct })) }));
      return;
    }
    const split = parts
      .map((part, index) => `${part.nombre.trim() || `Colaborador ${index + 1}`} ${part.pct}% (${part.inv?.direccion ?? "sin dirección"})`)
      .join(", ");
    void drawer.run(
      `Armá el trato: ${work.trim()} por ${price} ${TOKEN_SYMBOL}. Reparto: ${split}. Todavía no está en cadena.`,
    );
  }

  return (
    <div className="panel panel-enviar">
      <h1 className="screen-title">Enviar</h1>
      <p className="screen-sub">Armás el trato con el precio y el reparto. El cliente paga al contrato y la plata sale cuando aprobás la entrega.</p>

      <label className="field">
        <span>Trabajo</span>
        <input value={work} onChange={(event) => setWork(event.target.value)} placeholder="Qué trabajo es y para quién" />
      </label>

      <label className="field">
        <span>Precio en {TOKEN_SYMBOL} de prueba</span>
        <div className="field-row">
          <input
            inputMode="decimal"
            value={price}
            onChange={(event) => setPrice(event.target.value.replace(/[^0-9.]/g, ""))}
            placeholder="0,00"
          />
          <span className="unit">
            <UsdcMark size={16} />
            {TOKEN_SYMBOL}
          </span>
        </div>
      </label>

      <div className="field">
        <span>Reparto</span>

        <div className="rep-resumen">
          <div className="rep-pct">{total}%</div>
          <div className="rep-txt">
            <div className="rep-asig">asignado</div>
            <div className="rep-t2">
              {Number(price) > 0
                ? `${showAmount(Number(price))} · ${parts.length} pers.`
                : `entre ${parts.length} ${parts.length === 1 ? "persona" : "personas"}`}
            </div>
          </div>
          <span className="rep-chip">Borrador</span>
        </div>

        <SplitBar
          fina
          partes={parts.map((part) => ({ nombre: part.nombre.trim(), pct: Number(part.pct) || 0 }))}
          onRepartir={repartir}
        />

        <div className="rep-legend">
          {parts.map((part, index) => (
            <span key={index}>
              <b style={{ background: tonos[index % tonos.length] }} />
              {part.nombre.trim() || `Persona ${index + 1}`} {Number(part.pct) || 0}%
            </span>
          ))}
        </div>

        <div className="rep-personas">
          {parts.map((part, index) => (
            <div className={`rep-persona${index === 0 ? " me" : ""}`} key={index}>
              <div className="rep-ph">
                <span
                  className="rep-av"
                  style={{ background: tonos[index % tonos.length], color: textoSobre(tonos[index % tonos.length]) }}
                >
                  {(part.nombre.trim()[0] ?? "?").toUpperCase()}
                </span>
                <div className="rep-datos">
                  <div className="rep-nm">
                    <input
                      className="rep-nombre"
                      value={part.nombre}
                      onChange={(event) => update(index, { nombre: event.target.value })}
                      placeholder="Nombre"
                      spellCheck={false}
                    />
                    {index === 0 ? <span className="rep-vos">vos</span> : null}
                  </div>
                  <div className="rep-rol">
                    {index === 0 ? "Admin" : "Colaborador"} ·{" "}
                    {showAmount(((Number(price) || 0) * (Number(part.pct) || 0)) / 100)}
                  </div>
                </div>
                <label className="rep-campo">
                  <input
                    inputMode="numeric"
                    value={part.pct}
                    aria-label={`Porcentaje de ${part.nombre.trim() || `la persona ${index + 1}`}`}
                    onChange={(event) => update(index, { pct: event.target.value.replace(/[^0-9]/g, "").slice(0, 3) })}
                  />
                  <span>%</span>
                </label>
                {parts.length > 1 ? (
                  <button
                    className="icon-btn"
                    onClick={() => setParts((current) => current.filter((_, at) => at !== index))}
                    aria-label="Sacar"
                  >
                    <Close size={16} />
                  </button>
                ) : null}
              </div>

              <div className="part-estado">
                {!part.inv ? (
                  <button className="link-btn" disabled={part.creando} onClick={() => void invitar(index)}>
                    {part.creando ? "Creando el link…" : "Invitar"}
                  </button>
                ) : part.inv.estado === "aprobada" ? (
                  <span className="chip-estado ok">
                    ✓ Aprobada · {part.inv.direccion?.slice(0, 5)}…{part.inv.direccion?.slice(-4)}
                  </span>
                ) : part.inv.estado === "cargada" ? (
                  <>
                    <span className="chip-estado listo">Cargó su dirección</span>
                    <button className="link-btn" onClick={() => void aprobar(index)}>
                      Aprobar
                    </button>
                  </>
                ) : (
                  <span className="chip-estado falta">Falta que cargue la dirección</span>
                )}
              </div>

              {part.inv && part.inv.estado !== "aprobada" ? (
                <div className="part-link">
                  <button
                    className="link-btn"
                    onClick={() => {
                      void navigator.clipboard.writeText(part.inv?.url ?? "");
                      setAviso("Link copiado");
                      window.setTimeout(() => setAviso(null), 1600);
                    }}
                  >
                    <Copy size={14} /> Copiar link
                  </button>
                  <a
                    className="link-btn"
                    href={linkWhatsapp(part.inv.url ?? "", part.nombre, work.trim() || "un trato", Number(part.pct) || 0)}
                    target="_blank"
                    rel="noopener"
                  >
                    Mandar por WhatsApp
                  </a>
                  <button className="link-btn anular" onClick={() => void anular(index)}>
                    Anular link
                  </button>
                </div>
              ) : null}
              {part.cambio ? <p className="part-aviso">Cambiaste el porcentaje, aprobalo de nuevo.</p> : null}
              {part.error ? <p className="login-error">{part.error}</p> : null}
            </div>
          ))}
        </div>

        <div className="parts-foot">
          <button
            className="link-btn"
            onClick={() =>
              setParts((current) => {
                const siguiente = [...current, { nombre: "", pct: "" }];
                if (current.some((part) => part.inv)) return siguiente;
                const base = Math.floor(100 / siguiente.length);
                return siguiente.map((part, at) => ({
                  ...part,
                  pct: String(at === siguiente.length - 1 ? 100 - base * (siguiente.length - 1) : base),
                }));
              })
            }
          >
            <Plus size={16} />
            Sumar
          </button>
          <span className={total === 100 ? "total ok" : "total"}>
            {total === 100 ? "100%" : total > 100 ? `Sobra ${total - 100}%` : `Falta ${100 - total}%`}
          </span>
        </div>
      </div>

      <button className="primary-btn" disabled={!ready} onClick={build}>
        <ArrowUp size={18} />
        {faltan > 0 ? `Faltan ${faltan} ${faltan === 1 ? "dirección" : "direcciones"}` : "Armar el trato"}
      </button>
      {aviso ? <div className="toast">{aviso}</div> : null}

      {drawer.content || drawer.streaming || drawer.error ? (
        <SheetView content={drawer.content} streaming={drawer.streaming} error={drawer.error} onFollow={onFollow} />
      ) : null}
    </div>
  );
}
