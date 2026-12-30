"use client";

/**
 * Historial de trabajos: lo que pasó de verdad en el contrato, leído de los eventos de la cadena.
 * Cada fila lleva su hash y abre la transacción en stellar.expert, así se verifica sin creernos.
 */

import { useEffect, useState } from "react";

import { EXPLORER_CONTRACT, readActividad, type Actividad } from "@/lib/trato";
import { esPrueba } from "@/lib/entregas-de-prueba";

const ETIQUETA: Record<Actividad["tipo"], string> = {
  creada: "Entrega creada",
  pagada: "El cliente pagó",
  cobrada: "Cobró un colaborador",
  cerrada: "Entrega cerrada",
  devuelta: "Devuelta al cliente",
};

export const EXPLORER_TX = "https://stellar.expert/explorer/testnet/tx/";

export default function Historial() {
  const [filas, setFilas] = useState<Actividad[] | null>(null);
  const [error, setError] = useState(false);
  const [verTodo, setVerTodo] = useState(false);

  useEffect(() => {
    // Modo demo: el historial de Inicio tampoco muestra las entregas de prueba (ver lib/entregas-de-prueba.ts).
    readActividad(20, ["Identidad Coyuyo", "Landing SaltaDev"])
      .then((filas) => setFilas(filas.filter((fila) => !esPrueba(fila.entrega)).slice(0, 10)))
      .catch(() => { setError(true); setFilas([]); });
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
          <div className="hist-card" role="status" aria-label="Leyendo el historial">
            {[0, 1, 2].map((i) => (
              <div className="sk-fila" key={i}>
                <span className="sk sk-av" />
                <span className="sk-grupo">
                  <span className="sk sk-line" style={{ width: i === 1 ? "52%" : "72%" }} />
                  <span className="sk sk-short" />
                </span>
                <span className="sk sk-amt" />
              </div>
            ))}
          </div>
        ) : filas.length === 0 ? (
          <div className="hist-card">
            <div className="hist-row">
              <div className="hist-main">
                <span className="hist-nm">{error ? "No pude leer el historial" : "No hay movimientos recientes"}</span>
                <span className="hist-sub">{error ? "Volvé a abrir la pantalla para reintentar." : "Todavía no hay operaciones en el contrato."}</span>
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
                <span className="hist-amt">{fila.monto !== "0,00" ? `$${fila.monto}` : ""}</span>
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
                  <span className="hist-amt">{fila.monto !== "0,00" ? `$${fila.monto}` : ""}</span>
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
