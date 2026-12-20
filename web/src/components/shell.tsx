"use client";

/**
 * The fixed UI: header, the two actions (Enviar and Recibir) and the bottom navbar.
 * Enviar and Recibir are fixed screens; inside them OpenUI draws the deal. Agent mode is the chat.
 */

import { ChevronRight } from "@wonder-design/icons-react";
import { useCallback, useEffect, useState } from "react";

import { Tabbar, Topbar, type AppTab } from "@/components/chrome";
import ProyectosStrip from "@/components/proyectos-strip";
import Login from "@/components/login";
import RolGate from "@/components/rol-gate";
import Saldo from "@/components/saldo";
import Historial from "@/components/historial";
import AgentView from "@/components/agent";
import Enviar from "@/components/enviar";
import Recibir from "@/components/recibir";
import { cuentaActual, sesion, type Sesion } from "@/lib/accounts";
import { EnviarIcon, RecibirIcon } from "@/components/marks";


export default function Shell() {
  const [tab, setTab] = useState<AppTab>("inicio");
  // La cuenta se elige una vez y queda en el navegador; sin cuenta, la app no arranca.
  const [cuenta, setCuenta] = useState<Sesion | null>(null);
  // La puerta se dibuja recién cuando React ya está enganchado: si sale en el HTML estático,
  // el botón se ve pero el toque no hace nada hasta que hidrata (en el celular eso se siente
  // como que el login no responde).
  const [montado, setMontado] = useState(false);
  useEffect(() => {
    setCuenta(sesion());
    setMontado(true);
  }, []);

  const [pending, setPending] = useState<string | null>(null);

  // /?tab=enviar comes from the Proyectos screens' own navbar.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tab");
    if (t === "inicio" || t === "enviar" || t === "recibir" || t === "agente") setTab(t);
  }, []);

  const follow = useCallback((question: string) => {
    setPending(question);
    setTab("agente");
  }, []);

  return (
    <div className={"app" + (tab === "inicio" ? " inicio" : " grad-page")}>
      {tab === "inicio" ? null : <Topbar />}

      <main className="main">
        {tab === "inicio" ? (
          <section className="hero">
            <Topbar hero />
            <Saldo hero />
          </section>
        ) : null}
        {tab === "inicio" ? (
          <div className="acciones">
            <button className="accion" onClick={() => setTab("enviar")}>
              <span className="accion-icon"><EnviarIcon size={21} /></span>
              <span className="accion-txt">
                <span className="accion-titulo">Enviar</span>
                <span className="accion-sub">Crear el trato y repartir el pago</span>
              </span>
              <ChevronRight size={18} className="accion-go" />
            </button>
            <button className="accion" onClick={() => setTab("recibir")}>
              <span className="accion-icon"><RecibirIcon size={21} /></span>
              <span className="accion-txt">
                <span className="accion-titulo">Recibir</span>
                <span className="accion-sub">Cobrar tu parte</span>
              </span>
              <ChevronRight size={18} className="accion-go" />
            </button>
          </div>
        ) : null}
        {tab === "inicio" ? <ProyectosStrip /> : null}
        {tab === "inicio" ? <Historial /> : null}

        {tab === "enviar" ? <Enviar onFollow={follow} /> : null}
        {tab === "recibir" ? <Recibir /> : null}
        {tab === "agente" ? <AgentView pending={pending} onConsumed={() => setPending(null)} /> : null}
      </main>

      <Tabbar active={tab} onSelect={setTab} />

      {montado && !cuenta ? <Login onPick={setCuenta} /> : null}
      {montado && cuenta ? <RolGate /> : null}
    </div>
  );
}
