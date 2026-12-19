"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCuenta } from "@/lib/accounts";
import { readDelivery, readOwnerDeliveries, TOKEN_SYMBOL, type DeliveryView } from "@/lib/trato";

export default function ProyectosStrip() {
  const account = useCuenta();
  const [state, setState] = useState<{ address: string; rows: DeliveryView[]; unavailable?: boolean } | null>(null);
  useEffect(() => {
    if (!account) return;
    let active = true;
    readOwnerDeliveries(account.direccion)
      .then((ids) => Promise.all(ids.slice(-3).reverse().map(readDelivery)))
      .then((rows) => { if (active) setState({ address: account.direccion, rows }); })
      .catch(() => { if (active) setState({ address: account.direccion, rows: [], unavailable: true }); });
    return () => { active = false; };
  }, [account]);
  const current = account?.direccion === state?.address ? state : null;
  return <div className="pstrip">
    <div className="card-head"><span className="label">Tus proyectos</span><Link className="link" href="/proyectos">Ver todos</Link></div>
    {current?.rows.length ? <div className="strip">{current.rows.map((d) => <Link className="mini-card" key={d.id} href={`/proyectos/?entrega=${d.id}`}>
      <div className="mini-top"><span className="chip">#{d.id}</span><span className={`chip${d.claimed_bps === 10000 ? " ok" : ""}`}>{d.claimed_pct}% cobrado</span></div>
      <div className="mini-nm">{d.metadata_text || `Entrega #${d.id}`}</div>
      <div className="mini-amt">{d.paid_out_usdc} {TOKEN_SYMBOL} <span>de {d.price_usdc}</span></div>
      <div className="bar"><i style={{ width: `${d.claimed_pct}%` }} /></div>
    </Link>)}</div> : <p className="screen-sub">{current?.unavailable ? "No pude consultar tus entregas en testnet." : current ? "Todavía no creaste entregas." : account ? "Leyendo tus entregas en Stellar testnet…" : "Entrá para consultar tus entregas."}</p>}
  </div>;
}
