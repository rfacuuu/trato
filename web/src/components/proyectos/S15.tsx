"use client";

import { ChevronLeft } from "@wonder-design/icons-react";
import { useState } from "react";

import { demo } from "@/lib/demo-store";

const MOTIVOS = ["Falta una parte", "No es lo acordado", "Calidad", "Otro"];

export default function S15() {
  const [motivo, setMotivo] = useState("Falta una parte");
  const [detalle, setDetalle] = useState("");
  const valido = motivo.length > 0 && detalle.trim().length >= 8;

  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div><h2 className="ptitle">Revisión</h2></div>
    <span className="spacer"></span>
    <span className="chip warn">2 esperando</span>
  </header>

  <main className="main">
    <h1 className="screen-title">Esperando tu OK</h1>
    <p className="screen-sub">Aprobás vos. Hasta que no lo hacés, la plata de esa parte no se libera.</p>
    <div className="request">
      <div className="top">
        <span className="av av-b">S</span>
        <div className="txt">
          <div className="t1">Sofía · Manual de marca</div>
          <div className="t2">marcó entregado hace 3 h · vence en 5 días</div>
        </div>
      </div>
      <div className="why">“Manual de 24 páginas y los assets en el Drive del proyecto.”</div>
      <div className="btns">
        <button className="pillbtn">Rechazar</button>
        <button className="pillbtn accent">Aprobar</button>
      </div>
    </div>
  </main>

  <div className="backdrop">
    <div className="sheet">
      <div className="grab"></div>
      <h2>Rechazar la entrega</h2>
      <p className="sub">Sofía · Manual de marca</p>
      <div className="motivos">
        {MOTIVOS.map((texto) => (
          <span
            key={texto}
            className={"motivo" + (motivo === texto ? " on" : "")}
            onClick={() => setMotivo(texto)}
            role="button"
          >
            {texto}
          </span>
        ))}
      </div>
      <textarea
        className="note-input"
        value={detalle}
        onChange={(event) => setDetalle(event.target.value)}
        placeholder="Contale qué falta o qué corregir. Lo va a leer Sofía."
        rows={3}
        style={{ width: "100%", resize: "none", font: "inherit" }}
      />
      <p className="sub" style={{margin:'0 0 4px'}}>Sofía vuelve a “Trabajando”, ve el motivo y puede entregar de nuevo. No se mueve plata.</p>
      {!valido ? (
        <p className="sub" style={{margin:'0 0 4px',color:'#b23b3b'}}>
          Elegí un motivo y escribí al menos una línea: sin eso Sofía no sabe qué corregir.
        </p>
      ) : null}
      <div className="actions">
        <button className="pillbtn ghost-btn" style={{flex:'0 0 auto',padding:'0 22px'}}>Cancelar</button>
        <button
          className="pillbtn dark"
          disabled={!valido}
          onClick={() => demo.rechazar(motivo, detalle.trim())}
        >
          Rechazar entrega
        </button>
      </div>
    </div>
  </div>
</section>

  );
}
