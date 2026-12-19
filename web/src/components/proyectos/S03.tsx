"use client";

import { ChevronLeft } from "@wonder-design/icons-react";
import { useEffect, useState } from "react";

import { rampa } from "@/components/split-bar";
import { demo, plata, useDemo } from "@/lib/demo-store";

const AV = ["av-a", "av-b", "av-c", "av-d", "av-e"];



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
  const sobra = 100 - next.reduce((sum, pct) => sum + pct, 0);
  if (sobra !== 0) {
    const victima = next.findIndex((_, at) => at !== index);
    next[victima] = Math.max(0, next[victima] + sobra);
  }
  return next;
}

export default function S03() {
  const { proyectos } = useDemo();
  const proyecto = proyectos[0];
  const [pcts, setPcts] = useState<number[]>(() => proyecto.personas.map((persona) => persona.pct));
  const [guardado, setGuardado] = useState(false);

  useEffect(() => {
    setPcts(proyecto.personas.map((persona) => persona.pct));
  }, [proyecto.id]);

  const suma = pcts.reduce((sum, pct) => sum + pct, 0);
  const COLORES = rampa(proyecto.personas.length);

  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div><h2 className="ptitle">Reparto</h2></div>
    <span className="spacer"></span>
  </header>

  <main className="main">
    <h1 className="screen-title">Reparto del proyecto</h1>
    <p className="screen-sub">Arrastrá los porcentajes. Cuando el cliente paga, el reparto no se cambia más.</p>

    <div className="card">
      <div className="summary">
        <div className="pct-big">{suma}%</div>
        <div className="txt">
          <div style={{fontSize:'14.5px',fontWeight:600}}>asignado</div>
          <div className="t2">{plata(proyecto.total)} entre {proyecto.personas.length} personas</div>
        </div>
        <span className="chip soft">{guardado ? "Guardado" : "Borrador"}</span>
      </div>
      <div className="stackbar">
        {proyecto.personas.map((persona, index) => (
          <i key={persona.nombre} style={{ width: `${pcts[index]}%`, background: COLORES[index % COLORES.length] }}></i>
        ))}
      </div>
      <div className="legend">
        {proyecto.personas.map((persona, index) => (
          <span key={persona.nombre}><b style={{ background: COLORES[index % COLORES.length] }}></b>{persona.nombre} {pcts[index]}%</span>
        ))}
      </div>
    </div>

    <div className="card">
      {proyecto.personas.map((persona, index) => (
        <div className={"person" + (index === 0 ? " me" : "")} key={persona.nombre}>
          <div className="ph">
            <span className={"av " + AV[index % AV.length]}>{persona.inicial}</span>
            <div className="txt">
              <div className="nm">
                {persona.nombre}
                {index === 0 ? <span className="you">Vos</span> : null}
              </div>
              <div className="role">{persona.rol} · cobra {plata((proyecto.total * pcts[index]) / 100)}</div>
            </div>
            <div className="pct-edit">
              <input
                inputMode="numeric"
                value={pcts[index]}
                aria-label={`Porcentaje de ${persona.nombre}`}
                onChange={(event) => {
                  const limpio = event.target.value.replace(/[^0-9]/g, "").slice(0, 3);
                  setGuardado(false);
                  setPcts(repartir(pcts, index, limpio === "" ? 0 : Number(limpio)));
                }}
              />
              <span>%</span>
            </div>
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
              aria-label={`Porcentaje de ${persona.nombre}`}
              onChange={(event) => {
                setGuardado(false);
                setPcts(repartir(pcts, index, Number(event.target.value)));
              }}
              style={{ position: "absolute", inset: 0, width: "100%", opacity: 0, cursor: "pointer" }}
            />
          </div>
        </div>
      ))}
      <div className="total-row">
        <svg className="i sm" style={{color: suma === 100 ? 'var(--accent)' : '#b23b3b'}}><use href="#i-check-circle"/></svg>
        <span className="t">{suma}% asignado</span>
        <span className="spacer"></span>
        <span className="mono">{proyecto.personas.length} personas</span>
      </div>
    </div>

    <button
      className="pillbtn accent"
      style={{marginTop:'2px'}}
      onClick={() => {
        demo.guardarReparto(pcts);
        setGuardado(true);
      }}
    >
      {guardado ? "Reparto guardado" : "Guardar reparto"}
    </button>
    <div className="footnote">
      <svg className="i"><use href="#i-lock-simple"/></svg>
      <span>El reparto queda firmado en el contrato. Cuando el cliente paga ya no se puede reescribir: para cambiarlo hay que abrir una entrega nueva.</span>
    </div>
  </main>
</section>

  );
}
