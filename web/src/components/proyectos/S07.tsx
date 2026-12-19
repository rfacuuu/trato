"use client";

import { ChevronLeft, Close } from "@wonder-design/icons-react";
import { useState } from "react";

import { demo, plata } from "@/lib/demo-store";

const AV = ["av-a", "av-b", "av-c", "av-d", "av-e"];

type Persona = { nombre: string; inicial: string; rol: string; pct: number };

const EQUIPO: Persona[] = [
  { nombre: "Facu", inicial: "F", rol: "Admin", pct: 40 },
  { nombre: "Sofía", inicial: "S", rol: "Colaboradora", pct: 25 },
  { nombre: "Nico", inicial: "N", rol: "Colaborador", pct: 20 },
  { nombre: "Juli", inicial: "J", rol: "Colaboradora", pct: 15 },
];

/** Mueve un porcentaje y reparte la diferencia entre los demás, para que siempre sume 100. */
function repartir(pcts: number[], index: number, valor: number): number[] {
  const objetivo = Math.max(0, Math.min(100, Math.round(valor)));
  const otros = pcts.map((pct, at) => (at === index ? 0 : pct));
  const totalOtros = otros.reduce((sum, pct) => sum + pct, 0);
  const resto = 100 - objetivo;
  const next = pcts.map((pct, at) => {
    if (at === index) return objetivo;
    if (totalOtros === 0) return Math.round(resto / (pcts.length - 1));
    return Math.round((otros[at] / totalOtros) * resto);
  });
  // el redondeo puede dejar 99 o 101: se corrige en el primero que no sea el que se movió
  const suma = next.reduce((sum, pct) => sum + pct, 0);
  const sobra = 100 - suma;
  if (sobra !== 0) {
    const victima = next.findIndex((_, at) => at !== index);
    next[victima] = Math.max(0, next[victima] + sobra);
  }
  return next;
}

export default function S07() {
  const [nombre, setNombre] = useState("Identidad Coyuyo");
  const [monto, setMonto] = useState("1200");
  const [pcts, setPcts] = useState<number[]>(EQUIPO.map((persona) => persona.pct));

  const total = Number(monto.replace(/\./g, "").replace(",", ".")) || 0;
  const suma = pcts.reduce((sum, pct) => sum + pct, 0);
  const valido = nombre.trim().length > 1 && total > 0 && suma === 100;

  function iguales() {
    const base = Math.floor(100 / pcts.length);
    const resto = 100 - base * pcts.length;
    setPcts(pcts.map((_, index) => base + (index < resto ? 1 : 0)));
  }

  function crear() {
    if (!valido) return;
    demo.crearProyecto({
      nombre: nombre.trim(),
      cliente: `${EQUIPO.length} personas`,
      total,
      personas: EQUIPO.map((persona, index) => ({ ...persona, pct: pcts[index] })),
    });
  }

  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div><h2 className="ptitle">Nuevo proyecto</h2></div>
    <span className="spacer"></span>
    <span className="chip">Borrador</span>
  </header>

  <main className="main">
    <h1 className="screen-title">Armá el equipo y el reparto</h1>
    <p className="screen-sub">Quien se suma ve su parte y la del resto desde el día uno, antes de que haya plata.</p>

    <div className="field">
      <span className="label">Nombre</span>
      <input
        className="input"
        value={nombre}
        onChange={(event) => setNombre(event.target.value)}
        placeholder="Nombre del proyecto"
        style={{ border: 0, width: "100%", font: "inherit" }}
      />
    </div>

    <div className="field">
      <span className="label">Monto total</span>
      <div className="input big" style={{ display: "flex", alignItems: "baseline" }}>
        <input
          value={monto}
          onChange={(event) => setMonto(event.target.value.replace(/[^\d.,]/g, ""))}
          inputMode="decimal"
          placeholder="0"
          style={{ border: 0, background: "transparent", font: "inherit", width: "100%", outline: 0 }}
        />
        <span className="cur">USDC</span>
      </div>
    </div>

    <div className="card">
      <div className="card-head" style={{paddingBottom:'6px'}}>
        <span className="label">Equipo</span>
        <a className="link" href="#" onClick={(event) => { event.preventDefault(); iguales(); }}>Partes iguales</a>
      </div>
      {EQUIPO.map((persona, index) => (
        <div className={"person" + (index === 0 ? " me" : "")} key={persona.nombre}>
          <div className="ph">
            <span className={"av " + AV[index % AV.length]}>{persona.inicial}</span>
            <div className="txt">
              <div className="nm">
                {persona.nombre}
                {index === 0 ? <span className="you">Vos</span> : null}
              </div>
              <div className="role">{persona.rol} · {plata((total * pcts[index]) / 100)}</div>
            </div>
            <span className="pct">{pcts[index]}%</span>
          </div>
          <div className="slider">
            <div className="track"></div>
            <div className="fill" style={{ width: `${pcts[index]}%` }}></div>
            <div className="knob" style={{ left: `${pcts[index]}%` }}></div>
            <input
              type="range"
              min={0}
              max={100}
              value={pcts[index]}
              onChange={(event) => setPcts(repartir(pcts, index, Number(event.target.value)))}
              aria-label={`Porcentaje de ${persona.nombre}`}
              style={{ position: "absolute", inset: 0, width: "100%", opacity: 0, cursor: "pointer" }}
            />
          </div>
        </div>
      ))}
      <div className="invite-row">
        <span className="circ"><svg className="i sm"><use href="#i-link-simple"/></svg></span>
        <div style={{flex:1}}>
          <div>Invitar con un link</div>
          <div className="t2">Entra, ve el reparto y acepta su parte</div>
        </div>
        <svg className="i sm"><use href="#i-caret-right"/></svg>
      </div>
      <div className="total-row" style={{display:'flex',alignItems:'center',gap:'8px',paddingTop:'10px'}}>
        <span className="label" style={{flex:1}}>Total del reparto</span>
        <span style={{fontWeight:650,color: suma === 100 ? 'var(--accent)' : '#b23b3b'}}>{suma}%</span>
      </div>
    </div>

    <div className="prev">
      <div className="prev-top">
        <span className="label">Vista previa</span>
        <span className="pmeta">así lo ve el equipo</span>
      </div>
      <div className="prev-hero">
        <div className="hero-label">Total del proyecto</div>
        <div className="prev-amount">{plata(total)}<span className="cur">USDC</span></div>
        <div className="stack sm">
          {EQUIPO.map((persona, index) => (
            <span className={"av " + AV[index % AV.length]} key={persona.nombre}>{persona.inicial}</span>
          ))}
        </div>
      </div>
    </div>

    <button className="pillbtn accent" style={{marginTop:'2px'}} disabled={!valido} onClick={crear}>
      Crear proyecto
    </button>
    {!valido ? (
      <div className="footnote" style={{color:'#b23b3b'}}>
        <svg className="i"><use href="#i-info"/></svg>
        <span>{nombre.trim().length < 2 ? "Poné un nombre al proyecto." : total <= 0 ? "El monto tiene que ser mayor a cero." : "El reparto tiene que sumar 100%."}</span>
      </div>
    ) : (
      <div className="footnote">
        <svg className="i"><use href="#i-lock-simple"/></svg>
        <span>El reparto queda firmado en el contrato. Se puede cambiar hasta que el cliente paga.</span>
      </div>
    )}
  </main>
</section>

  );
}
