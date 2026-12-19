"use client";

/**
 * Historial de trabajos: lo que pasó de verdad en el contrato, leído de los eventos de la cadena.
 * Cada fila lleva su hash y abre la transacción en stellar.expert, así se verifica sin creernos.
 */

import { useEffect, useState } from "react";

import { EXPLORER_CONTRACT, readActividad, type Actividad } from "@/lib/trato";
import { useDemo } from "@/lib/demo-store";

const ETIQUETA: Record<Actividad["tipo"], string> = {
  creada: "Entrega creada",
  pagada: "El cliente pagó",
  cobrada: "Cobró un colaborador",
  cerrada: "Entrega cerrada",
  devuelta: "Devuelta al cliente",
};

export const EXPLORER_TX = "https://stellar.expert/explorer/testnet/tx/";

export default function Historial() {
  const { proyectos } = useDemo();
  const [filas, setFilas] = useState<Actividad[] | null>(null);
  const [verTodo, setVerTodo] = useState(false);

  useEffect(() => {
    const nombres = proyectos.map((proyecto) => proyecto.nombre).concat(["Identidad Coyuyo", "Landing SaltaDev"]);
    readActividad(10, Array.from(new Set(nombres)))
      .then(setFilas)
      .catch(() => setFilas([]));
  }, []);

  const visibles = (filas ?? []).slice(0, 3);

  return (
    <>
      <section className="historial">
        <div className="hist-head">
          <span className="hist-label">Historial de trabajos</span>
          <button
            className="hist-link"
            onClick={() => setVerTodo(true)}
            style={{ border: 0, background: "transparent", font: "inherit", padding: 0, cursor: "pointer" }}
          >
            Ver todo
          </button>
        </div>

        {filas === null ? (
          <div className="hist-card">
            <div className="hist-row">
              <div className="hist-main">
                <span className="hist-sub">Leyendo la cadena…</span>
              </div>
            </div>
          </div>
        ) : filas.length === 0 ? (
          <div className="hist-card">
            <div className="hist-row">
              <div className="hist-main">
                <span className="hist-nm">Todavía no hay movimientos</span>
                <span className="hist-sub">Cuando el contrato registre algo, aparece acá.</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="hist-card">
            {visibles.map((fila, i) => (
              <a
                className="hist-row entra"
                key={fila.hash}
                href={EXPLORER_TX + fila.hash}
                target="_blank"
                rel="noopener"
                style={{ textDecoration: "none", color: "inherit", ["--i" as string]: i }}
              >
                <div className="hist-main">
                  <span className="hist-nm">
                    {(fila.proyecto ? fila.proyecto + " · " : "") + ETIQUETA[fila.tipo] + " · #" + fila.entrega}
                  </span>
                  <span className="hist-sub">
                    {fila.quien ? fila.quien + " · " : ""}
                    {fila.hash.slice(0, 8)}…
                  </span>
                </div>
                <span className="hist-amt">{fila.monto !== "0,00" ? "$" + fila.monto : ""}</span>
              </a>
            ))}
          </div>
        )}
      </section>

      {verTodo ? (
        <div className="sheet-backdrop" onClick={() => setVerTodo(false)}>
          <div className="sheet" onClick={(event) => event.stopPropagation()}>
            <div className="sheet-grab" />
            <div className="hist-head" style={{ marginBottom: "6px" }}>
              <span className="hist-label">Historial de trabajos</span>
              <span className="hist-sub">{(filas ?? []).length} movimientos en cadena</span>
            </div>
            <div className="hist-card">
              {(filas ?? []).map((fila, i) => (
                <a
                  className="hist-row entra"
                  key={fila.hash}
                  href={EXPLORER_TX + fila.hash}
                  target="_blank"
                  rel="noopener"
                  style={{ textDecoration: "none", color: "inherit", ["--i" as string]: i }}
                >
                  <div className="hist-main">
                    <span className="hist-nm">
                      {(fila.proyecto ? fila.proyecto + " · " : "") + ETIQUETA[fila.tipo] + " · #" + fila.entrega}
                    </span>
                    <span className="hist-sub">
                      {fila.quien ? fila.quien + " · " : ""}
                      {fila.hash.slice(0, 8)}…
                    </span>
                  </div>
                  <span className="hist-amt">{fila.monto !== "0,00" ? "$" + fila.monto : ""}</span>
                </a>
              ))}
            </div>
            <a className="link" href={EXPLORER_CONTRACT} target="_blank" rel="noopener" style={{ padding: "10px 0", color: "var(--accent)", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
              Ver el contrato en el explorer
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
