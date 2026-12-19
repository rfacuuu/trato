"use client";

/**
 * Historial de trabajos del Inicio: las entregas que ya existen en los proyectos, con su estado.
 * Los importes son los de las entregas, tal como los muestra el diseño; no hay números inventados.
 */

import { useState } from "react";

const TRABAJOS = [
  { nombre: "Logo y símbolo", proyecto: "Identidad Coyuyo", estado: "Cobrada", monto: 480 },
  { nombre: "Manual de marca", proyecto: "Identidad Coyuyo", estado: "En escrow", monto: 480 },
  { nombre: "Landing", proyecto: "Identidad Coyuyo", estado: "Sin empezar", monto: 240 },
  { nombre: "Marca Cardones", proyecto: "Marca Cardones", estado: "Cerrado el 4 dic", monto: 800 },
];

const fmt = (n: number) =>
  "$" + n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function Historial() {
  const [verTodo, setVerTodo] = useState(false);
  return (
    <>
    <section className="historial">
      <div className="hist-head">
        <span className="hist-label">Historial de trabajos</span>
        <button className="hist-link" onClick={() => setVerTodo(true)} style={{border:0,background:"transparent",font:"inherit",padding:0,cursor:"pointer"}}>Ver todo</button>
      </div>
      <div className="hist-card">
        {TRABAJOS.map((t) => (
          <div className="hist-row" key={t.nombre}>
            <div className="hist-main">
              <span className="hist-nm">{t.nombre}</span>
              <span className="hist-sub">
                {t.proyecto === t.nombre ? t.estado : `${t.proyecto} · ${t.estado}`}
              </span>
            </div>
            <span className="hist-amt">{fmt(t.monto)}</span>
          </div>
        ))}
      </div>
    </section>

      {verTodo ? (
        <div className="sheet-backdrop" onClick={() => setVerTodo(false)}>
          <div className="sheet" onClick={(event) => event.stopPropagation()}>
            <div className="sheet-grab" />
            <div className="hist-head" style={{marginBottom:"6px"}}>
              <span className="hist-label">Historial de trabajos</span>
              <span className="hist-sub">{TRABAJOS.length} trabajos</span>
            </div>
            <div className="hist-card">
              {TRABAJOS.map((t) => (
                <div className="hist-row" key={t.nombre + t.proyecto}>
                  <div className="hist-main">
                    <span className="hist-nm">{t.nombre}</span>
                    <span className="hist-sub">{t.proyecto} · {t.estado}</span>
                  </div>
                  <span className="hist-amt">{fmt(t.monto)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
