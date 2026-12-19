"use client";

/**
 * The fixed UI: header, two blocks (Enviar and Recibir) and the bottom navbar.
 * Enviar and Recibir are fixed screens; inside them OpenUI draws the deal. Agent mode is the chat.
 */

import { Account, Agent, ArrowDown, ArrowUp, Check, Folder, Grid } from "@wonder-design/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useCallback, useEffect, useState } from "react";

import AccountSheet from "@/components/account";
import ProyectosStrip from "@/components/proyectos-strip";
import ChainStrip from "@/components/chain";
import AgentView from "@/components/agent";
import Enviar from "@/components/enviar";
import Recibir from "@/components/recibir";
import { StellarMark, UsdcMark } from "@/components/marks";

type Tab = "inicio" | "enviar" | "recibir" | "agente";

const TABS: Array<{ id: Tab; label: string; Icon: typeof Grid }> = [
  { id: "inicio", label: "Inicio", Icon: Grid },
  { id: "enviar", label: "Enviar", Icon: ArrowUp },
  { id: "recibir", label: "Recibir", Icon: ArrowDown },
  { id: "agente", label: "Agente", Icon: Agent },
];

export default function Shell() {
  const pathname = usePathname();
  const onProyectos = pathname.startsWith("/proyectos");
  const [tab, setTab] = useState<Tab>("inicio");
  const [account, setAccount] = useState(false);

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
    <div className="app">
      <header className="topbar">
        <span className="brand">Trato</span>
        <button className="avatar" onClick={() => setAccount(true)} aria-label="Cuenta">
          <Account size={20} />
        </button>
      </header>

      <main className="main">
        {tab === "inicio" ? (
          <div className="blocks">
            <button className="block" onClick={() => setTab("enviar")}>
              <span className="block-title">Enviar</span>
              <span className="art">
                <span className="art-row">
                  <span className="coin">
                    <UsdcMark size={26} />
                  </span>
                  <span className="bar">
                    <i className="a" />
                    <i className="b" />
                  </span>
                </span>
              </span>
            </button>

            <button className="block" onClick={() => setTab("recibir")}>
              <span className="block-title">Recibir</span>
              <span className="art">
                <span className="art-row">
                  <span className="coin">
                    <StellarMark size={24} />
                  </span>
                  <span className="tick">
                    <Check size={18} />
                  </span>
                </span>
              </span>
            </button>
          </div>
        ) : null}
        {tab === "inicio" ? <ProyectosStrip /> : null}
        {tab === "inicio" ? <ChainStrip /> : null}

        {tab === "enviar" ? <Enviar onFollow={follow} /> : null}
        {tab === "recibir" ? <Recibir onFollow={follow} /> : null}
        {tab === "agente" ? <AgentView pending={pending} onConsumed={() => setPending(null)} /> : null}
      </main>

      <nav className="tabbar">
        {TABS.map(({ id, label, Icon }) => (
          <Fragment key={id}>
            <button
              className={tab === id ? "tab on" : "tab"}
              onClick={() => setTab(id)}
              aria-current={tab === id ? "page" : undefined}
            >
              <Icon size={22} />
              <span>{label}</span>
            </button>
            {id === "recibir" ? (
              <Link className={onProyectos ? "tab on" : "tab"} href="/proyectos" aria-current={onProyectos ? "page" : undefined}>
                <Folder size={22} />
                <span>Proyectos</span>
              </Link>
            ) : null}
          </Fragment>
        ))}
      </nav>

      {account ? <AccountSheet onClose={() => setAccount(false)} /> : null}
    </div>
  );
}
