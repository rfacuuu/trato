"use client";

/**
 * El chrome de la app: header y navbar inferior. Lo usan igual el inicio y las rutas de
 * Proyectos, así no hay dos barras ni dos sets de iconos conviviendo.
 */

import { Account, Agent, ArrowDown, ArrowUp, Folder, Grid } from "@wonder-design/icons-react";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";

import AccountSheet from "@/components/account";
import { esDemo, reiniciarDemo, useSesion } from "@/lib/accounts";
import { TratoLockup } from "@/components/marks";

export type AppTab = "inicio" | "enviar" | "recibir" | "agente";
export type ActiveTab = AppTab | "proyectos";

const TABS: Array<{ id: AppTab; label: string; Icon: typeof Grid }> = [
  { id: "inicio", label: "Inicio", Icon: Grid },
  { id: "enviar", label: "Enviar", Icon: ArrowUp },
  { id: "recibir", label: "Recibir", Icon: ArrowDown },
  { id: "agente", label: "Agente", Icon: Agent },
];

/** Aviso de la demo de jurados: dice donde esta parado y devuelve la app a su estado inicial. */
function AvisoDemo() {
  const sesion = useSesion();
  if (!esDemo(sesion)) return null;
  return <div className="demo-aviso">
    <span>Estás en el acceso de jurados</span>
    <button type="button" onClick={() => { reiniciarDemo(); location.reload(); }}>Reiniciar demo</button>
  </div>;
}

export function Topbar({ hero = false }: { hero?: boolean }) {
  const [account, setAccount] = useState(false);
  const [saludo, setSaludo] = useState("Buen día");

  useEffect(() => {
    const h = new Date().getHours();
    setSaludo(h < 6 ? "Buenas noches" : h < 13 ? "Buen día" : h < 20 ? "Buenas tardes" : "Buenas noches");
  }, []);

  return (
    <>
      <AvisoDemo />
      {hero ? (
        <header className="topbar hero-top">
          <div className="hero-bar">
            <span className="brand">
              <TratoLockup height={19} />
            </span>
            <button className="avatar" onClick={() => setAccount(true)} aria-label="Cuenta">
              <Account size={20} />
            </button>
          </div>
          <div className="hero-greet">
            <span className="hero-hi">{saludo}</span>
            <span className="hero-name">Facundo</span>
          </div>
        </header>
      ) : (
        <header className="topbar grad-top">
          <span className="brand">
            <TratoLockup height={19} />
          </span>
          <button className="avatar grad-av" onClick={() => setAccount(true)} aria-label="Cuenta">
            <Account size={20} />
          </button>
        </header>
      )}
      {account ? <AccountSheet onClose={() => setAccount(false)} /> : null}
    </>
  );
}


export function Tabbar({
  active,
  onSelect,
}: {
  active: ActiveTab;
  onSelect?: (tab: AppTab) => void;
}) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  function go(tab: AppTab) {
    if (onSelect) return onSelect(tab);
    window.location.href = tab === "inicio" ? `${base}/` : `${base}/?tab=${tab}`;
  }

  return (
    <nav className="tabbar">
      {TABS.map(({ id, label, Icon }) => (
        <Fragment key={id}>
          <button
            className={active === id ? "tab on" : "tab"}
            onClick={() => go(id)}
            aria-current={active === id ? "page" : undefined}
          >
            <Icon size={22} />
            <span>{label}</span>
          </button>
          {id === "recibir" ? (
            <Link
              className={active === "proyectos" ? "tab on" : "tab"}
              href="/proyectos"
              aria-current={active === "proyectos" ? "page" : undefined}
            >
              <Folder size={22} />
              <span>Proyectos</span>
            </Link>
          ) : null}
        </Fragment>
      ))}
    </nav>
  );
}
