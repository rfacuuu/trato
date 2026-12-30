"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CUENTAS, useCuenta } from "@/lib/accounts";
import { readDelivery, readOwnerDeliveries, type DeliveryView } from "@/lib/trato";
import { esPrueba } from "@/lib/entregas-de-prueba";

const AV = ["av-a", "av-b", "av-c", "av-d", "av-e"];

/** Inicial para el círculo: "Vos" para la cuenta propia, el nombre de las cuentas conocidas y,
 *  para el resto, la primera letra de la cola de la dirección. En el contrato no hay nombres. */
function inicial(direccion: string, propia?: string): string {
  if (propia && direccion === propia) return "V";
  const cuenta = CUENTAS.find((c) => c.direccion === direccion);
  if (cuenta) return cuenta.nombre.trim().charAt(0).toUpperCase();
  const cola = direccion.slice(-5).replace(/[^A-Z0-9]/gi, "");
  return (cola.charAt(0) || "?").toUpperCase();
}

function personas(d: DeliveryView, propia?: string): string[] {
  const todas = [d.owner, ...d.splits.map((s) => s.collaborator)].filter(Boolean);
  return Array.from(new Set(todas));
}

function Avatares({ entrega, propia }: { entrega: DeliveryView; propia?: string }) {
  const gente = personas(entrega, propia);
  const visibles = gente.slice(0, 4);
  const resto = gente.length - visibles.length;
  return (
    <span className="mini-av">
      {visibles.map((direccion, i) => (
        <span className={"av " + AV[i % AV.length]} key={direccion} title={direccion}>
          {inicial(direccion, propia)}
        </span>
      ))}
      {resto > 0 ? <span className="av mas">+{resto}</span> : null}
    </span>
  );
}

export default function ProyectosStrip() {
  const account = useCuenta();
  const [state, setState] = useState<{ address: string; rows: DeliveryView[]; unavailable?: boolean } | null>(null);
  useEffect(() => {
    if (!account) return;
    let active = true;
    readOwnerDeliveries(account.direccion)
      // Modo demo: el carrusel de Inicio tampoco muestra las entregas de prueba (ver lib/demo.ts).
      .then((ids) => Promise.all(ids.filter((id) => !esPrueba(id)).slice(-3).reverse().map(readDelivery)))
      .then((rows) => { if (active) setState({ address: account.direccion, rows }); })
      .catch(() => { if (active) setState({ address: account.direccion, rows: [], unavailable: true }); });
    return () => { active = false; };
  }, [account]);
  const current = account?.direccion === state?.address ? state : null;
  return <div className="pstrip">
    <div className="card-head"><span className="label">Tus proyectos</span><Link className="link" href="/proyectos">Ver todos</Link></div>
    {current?.rows.length ? <div className="strip">{current.rows.map((d) => <Link className="mini-card" key={d.id} href={`/proyectos/?entrega=${d.id}`}>
      <div className="mini-top">
        <Avatares entrega={d} propia={account?.direccion} />
        <span className={`chip${d.claimed_pct > 0 ? " ok" : ""}`}>{d.claimed_pct}%</span>
      </div>
      <div className="mini-nm">{d.metadata_text || `Entrega #${d.id}`}</div>
      <div className="mini-amt">${d.paid_out_usdc} <span>de ${d.price_usdc}</span></div>
      <div className="bar"><i style={{ width: `${d.claimed_pct}%` }} /></div>
    </Link>)}</div> : current ? <p className="screen-sub">{current.unavailable ? "No pude leer tus proyectos. Probá de nuevo en un rato." : "Todavía no creaste entregas."}</p> : account ? (
      <div className="strip" role="status" aria-label="Leyendo tus proyectos">
        {[0, 1].map((i) => (
          <div className="mini-card sk-card" key={i}>
            <span className="sk sk-line" style={{ width: i === 0 ? "58%" : "44%" }} />
            <span className="sk sk-amt" />
            <span className="sk sk-bar" />
          </div>
        ))}
      </div>
    ) : <p className="screen-sub">Entrá para consultar tus entregas.</p>}
  </div>;
}
