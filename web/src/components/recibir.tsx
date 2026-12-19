"use client";

import Link from "next/link";
import { useState } from "react";
import { StrKey } from "@stellar/stellar-sdk";
import { useCuenta } from "@/lib/accounts";
import { TOKEN_SYMBOL, readClaimed, readDelivery, type DeliveryView } from "@/lib/trato";

export default function Recibir() {
  const cuenta = useCuenta();
  const [wallet, setWallet] = useState("");
  const [id, setId] = useState("");
  const [result, setResult] = useState<{ view: DeliveryView; address: string; claimed: boolean } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const address = wallet.trim().toUpperCase() || cuenta?.direccion || "";
  async function read() {
    setResult(null);
    setError("");
    if (!StrKey.isValidEd25519PublicKey(address) || !Number.isSafeInteger(Number(id)) || Number(id) < 1) {
      setError("Ingresá un número de entrega y una dirección válida de Stellar.");
      return;
    }
    setBusy(true);
    try {
      const view = await readDelivery(Number(id));
      const claimed = view.status === "Closed" || (view.status === "Paid" && view.splits.some((s) => s.collaborator === address) && await readClaimed(view.id, address));
      setResult({ view, address, claimed });
    } catch { setError("No pude consultar esa entrega en Stellar testnet."); }
    finally { setBusy(false); }
  }
  const mine = result?.view.splits.find((s) => s.collaborator === result.address);
  return <div className="panel">
    <h1 className="screen-title">Recibir</h1>
    <p className="screen-sub">Consultá lo que te corresponde en Stellar testnet.</p>
    <form onSubmit={(e) => { e.preventDefault(); void read(); }}>
      <label className="field"><span>Número de entrega</span><input value={id} onChange={(e) => { setId(e.target.value); setResult(null); }} type="number" min={1} step={1} required disabled={busy} /></label>
      <label className="field"><span>Dirección de Stellar</span><input className="mono" value={wallet} onChange={(e) => { setWallet(e.target.value); setResult(null); }} placeholder={cuenta?.direccion ?? "Pegá tu dirección"} spellCheck={false} disabled={busy} /></label>
      <button className="primary-btn" disabled={busy} type="submit">{busy ? "Consultando…" : "Ver mi parte"}</button>
    </form>
    {error && <p className="login-error" role="alert">{error}</p>}
    {result && <section className="field" aria-live="polite">
      <strong>{result.view.metadata_text || `Entrega #${result.view.id}`}</strong>
      {mine ? <><span>{mine.pct}% · {mine.amount_usdc} {TOKEN_SYMBOL} de prueba</span><span>{result.claimed ? "Tu parte ya fue cobrada." : result.view.status === "Paid" ? "El depósito está confirmado." : result.view.status === "Refunded" ? "El depósito fue devuelto." : "Todavía no hay depósito."}</span></> : <span>Esa cuenta no está en el reparto.</span>}
      <Link className="link" href={`/proyectos/?entrega=${result.view.id}`}>{mine && !result.claimed && result.view.status === "Paid" && cuenta?.direccion === result.address ? "Ir a cobrar" : "Abrir entrega"}</Link>
    </section>}
  </div>;
}
