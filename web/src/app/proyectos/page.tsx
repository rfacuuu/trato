"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Tabbar, Topbar } from "@/components/chrome";
import Login from "@/components/login";
import { CUENTAS, useCuenta, type Cuenta } from "@/lib/accounts";
import { CONTRACT_ID, EXPLORER_CONTRACT, TOKEN_SYMBOL, readClaimed, readDelivery, readOwnerDeliveries, type DeliveryView } from "@/lib/trato";
import { TransactionError, confirmDelivery, runDeliveryAction, transactionLink, type DeliveryAction } from "@/lib/delivery-actions";
import "./proyectos.css";

const states: Record<string, string> = { Created: "Esperando depósito", Paid: "Depositada", Closed: "Cerrada", Refunded: "Reembolsada" };
const name = (d: DeliveryView) => d.metadata_text || `Entrega #${d.id}`;
const short = (a: string) => `${a.slice(0, 6)}…${a.slice(-5)}`;
const decimalPercent = (value: string) => /^\d{1,3}(?:[.,]\d{1,2})?$/.test(value) ? Math.round(Number(value.replace(",", ".")) * 100) : 0;
const description = (error: unknown) => error instanceof Error ? error.message : "Ocurrió un error.";
type Review = { delivered: string[]; approved: boolean };
const noReview: Review = { delivered: [], approved: false };
const reviewKey = (id: number) => `trato.proyectos.review.${CONTRACT_ID}.${id}`;
function readReview(id: number): Review {
  try { return JSON.parse(localStorage.getItem(reviewKey(id)) ?? "null") ?? noReview; }
  catch { return noReview; }
}

function ProjectCard({ d, onClick }: { d: DeliveryView; onClick: () => void }) {
  return <button className="pcard project-row" onClick={onClick}>
    <div className="head"><div className="txt"><div className="nm">{name(d)}</div><div className="who">#{d.id} · {d.splits.length} en el reparto</div></div>
      <span className={d.status === "Paid" ? "chip ok" : "chip"}>{states[d.status] ?? d.status}</span></div>
    <div className="fig"><span className="big">{d.paid_out_usdc} {TOKEN_SYMBOL}</span><span className="of">de {d.price_usdc}</span></div>
    <div className="bar"><i style={{ width: `${d.claimed_pct}%` }} /></div>
  </button>;
}

function NewDelivery({ account, busy, cancel, create }: { account: Cuenta; busy: boolean; cancel: () => void; create: (input: DeliveryAction) => void }) {
  const other = CUENTAS.find((a) => a.id !== account.id)!;
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [splits, setSplits] = useState([{ address: account.direccion, pct: "60" }, { address: "", pct: "40" }]);
  const [validation, setValidation] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    const next = splits.map((s) => ({ address: s.address.trim().toUpperCase(), bps: decimalPercent(s.pct) }));
    if (new TextEncoder().encode(title.trim()).length > 32) return setValidation("El título no puede superar 32 bytes.");
    if (next.some((s) => !/^G[A-Z2-7]{55}$/.test(s.address) || s.bps <= 0) || new Set(next.map((s) => s.address)).size !== next.length || next.reduce((n, s) => n + s.bps, 0) !== 10_000) {
      return setValidation("Ingresá cuentas de Stellar distintas y porcentajes positivos que sumen 100%.");
    }
    setValidation("");
    create({ action: "create_delivery", title: title.trim(), price: price.trim(), splits: next });
  }
  return <form className="pcard project-forms" onSubmit={submit}>
    <h2 className="nm">Nueva entrega</h2>
    <label className="field"><span>Nombre de la entrega</span><input required maxLength={32} value={title} onChange={(e) => setTitle(e.target.value)} /></label>
    <label className="field"><span>Precio en {TOKEN_SYMBOL} de prueba</span><input required inputMode="decimal" placeholder="0,01" value={price} onChange={(e) => setPrice(e.target.value)} /></label>
    {splits.map((s, i) => <div className="project-split-fields" key={i}>
      <label className="field"><span>Cuenta {i + 1}</span><input required className="mono" value={s.address} placeholder="Dirección de Stellar" onChange={(e) => setSplits((all) => all.map((x, j) => j === i ? { ...x, address: e.target.value } : x))} /></label>
      <label className="field"><span>Porcentaje</span><input required inputMode="decimal" value={s.pct} onChange={(e) => setSplits((all) => all.map((x, j) => j === i ? { ...x, pct: e.target.value } : x))} /></label>
    </div>)}
    <div className="project-links">
      <button type="button" className="link" disabled={busy || splits.length > 9} onClick={() => setSplits([...splits, { address: "", pct: "" }])}>Agregar parte</button>
      <button type="button" className="link" disabled={busy || splits.length < 2} onClick={() => setSplits(splits.slice(0, -1))}>Quitar última</button>
      {splits.length === 2 && !splits[1].address && <button type="button" className="link" disabled={busy} onClick={() => setSplits([splits[0], { ...splits[1], address: other.direccion }])}>Usar {other.nombre} para la otra parte</button>}
    </div>
    {validation && <p role="alert" className="login-error">{validation}</p>}
    <button type="submit" className="primary-btn" disabled={busy}>Crear en Stellar testnet</button>
    <button type="button" className="link" disabled={busy} onClick={cancel}>Cancelar</button>
  </form>;
}

function ProjectWorkspace({ account }: { account: Cuenta }) {
  const [rows, setRows] = useState<DeliveryView[]>([]);
  const [listing, setListing] = useState(true);
  const [listError, setListError] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [detail, setDetail] = useState<DeliveryView | null>(null);
  const [detailError, setDetailError] = useState("");
  const [claimed, setClaimed] = useState<boolean | null>(null);
  const [deliveryId, setDeliveryId] = useState("");
  const [create, setCreate] = useState(false);
  const [review, setReview] = useState<Review>(noReview);
  const [reviewMessage, setReviewMessage] = useState("");
  const [confirmation, setConfirmation] = useState<DeliveryAction | null>(null);
  const [version, setVersion] = useState(0);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const [tx, setTx] = useState<{ text: string; hash?: string; uncertain?: boolean; error?: boolean } | null>(null);
  const pendingAction = useRef<DeliveryAction | null>(null);

  useEffect(() => {
    const value = Number(new URLSearchParams(location.search).get("entrega"));
    if (Number.isSafeInteger(value) && value > 0) setSelected(value);
  }, []);

  useEffect(() => {
    let current = true;
    setListing(true);
    setListError("");
    (async () => {
      const owners = await Promise.allSettled(CUENTAS.map((a) => readOwnerDeliveries(a.direccion)));
      const ids = [...new Set(owners.flatMap((result) => result.status === "fulfilled" ? result.value : []))].sort((a, b) => b - a);
      const batch: PromiseSettledResult<DeliveryView>[] = [];
      for (let i = 0; i < ids.length && current; i += 8) batch.push(...await Promise.allSettled(ids.slice(i, i + 8).map(readDelivery)));
      if (!current) return;
      setRows(batch.flatMap((r) => r.status === "fulfilled" ? [r.value] : []).filter((d) => d.owner === account.direccion || d.payer === account.direccion || d.splits.some((s) => s.collaborator === account.direccion)));
      setListing(false);
      if (owners.some((r) => r.status === "rejected") || batch.some((r) => r.status === "rejected")) setListError("No pude leer parte de la lista de Stellar. Podés actualizar o abrir una entrega por número.");
    })();
    return () => { current = false; };
  }, [account.direccion, version]);

  useEffect(() => {
    let current = true;
    setDetail(null);
    setClaimed(null);
    setDetailError("");
    setReviewMessage("");
    if (!selected) return;
    setReview(readReview(selected));
    readDelivery(selected).then(async(d) => {
      if (!current) return;
      setDetail(d);
      if (d.status === "Paid" && d.splits.some((s) => s.collaborator === account.direccion)) {
        try {
          const has = await readClaimed(d.id, account.direccion);
          if (current) setClaimed(has);
        } catch {
          if (current) setDetailError("No pude comprobar si tu parte ya fue cobrada. Actualizá antes de cobrar.");
        }
      }
    }).catch(() => { if (current) setDetailError("No pude leer esa entrega en Stellar testnet. Revisá el número o actualizá."); });
    return () => { current = false; };
  }, [selected, version, account.direccion]);

  function show(id: number | null) {
    setSelected(id);
    setConfirmation(null);
    setCreate(false);
    const url = new URL(location.href);
    if (id) url.searchParams.set("entrega", String(id));
    else url.searchParams.delete("entrega");
    history.replaceState(null, "", url);
  }
  function changeReview(value: Review) {
    if (!detail) return;
    try {
      localStorage.setItem(reviewKey(detail.id), JSON.stringify(value));
      setReview(value);
      setReviewMessage(value.approved ? "Aprobación guardada en este navegador." : "Entrega marcada en este navegador.");
    } catch {
      setReviewMessage("El navegador no permitió guardar el cambio.");
    }
  }
  function complete(hash: string, value: unknown, action: DeliveryAction | null) {
    setTx({ text: "Confirmada en Stellar testnet.", hash });
    setVersion((v) => v + 1);
    if (action?.action === "create_delivery" && Number.isSafeInteger(Number(value)) && Number(value) > 0) show(Number(value));
  }
  async function run(action: DeliveryAction) {
    if (lock.current) return;
    lock.current = true;
    pendingAction.current = action;
    setBusy(true);
    setConfirmation(null);
    setTx({ text: "Preparando la transacción en testnet…" });
    try {
      const result = await runDeliveryAction(action, (hash) => setTx({ text: "Recibida. Esperando confirmación de Stellar testnet…", hash }));
      complete(result.hash, result.value, action);
    } catch (error) {
      const extra = error instanceof TransactionError ? error : null;
      setTx({ text: description(error), hash: extra?.hash, uncertain: extra?.uncertain, error: true });
      setVersion((v) => v + 1);
    } finally { lock.current = false; setBusy(false); }
  }
  async function verify(hash: string) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      const result = await confirmDelivery(hash);
      complete(result.hash, result.value, pendingAction.current);
    } catch (error) {
      setTx({ text: description(error), hash, uncertain: error instanceof TransactionError && error.uncertain, error: true });
    } finally { lock.current = false; setBusy(false); }
  }

  const final = (d: DeliveryView) => d.status === "Closed" || d.status === "Refunded";
  const owner = detail?.owner === account.direccion;
  const share = detail?.splits.find((s) => s.collaborator === account.direccion);
  const stopped = busy || Boolean(tx?.uncertain);
  const transaction = (action: "pay" | "claim" | "close") => {
    if (!detail || stopped) return;
    setConfirmation(action === "pay" ? { action, id: detail.id, expectedPrice: detail.price_raw } : { action, id: detail.id });
  };
  return <div className="main project-live">
    <header><span className="label">Stellar testnet · {TOKEN_SYMBOL} de prueba</span><h1 className="screen-title">Proyectos</h1><p className="screen-sub">{account.nombre} · {short(account.direccion)}</p></header>
    {tx && <div className="pcard project-result" role={tx.error ? "alert" : "status"}>{tx.text}
      {tx.hash && <a className="link" href={transactionLink(tx.hash)} target="_blank" rel="noreferrer">Ver transacción · {short(tx.hash)}</a>}
      {tx.hash && tx.uncertain && <button className="link" disabled={busy} onClick={() => void verify(tx.hash!)}>Consultar confirmación</button>}
      {!tx.hash && tx.uncertain && <button className="link" disabled={busy} onClick={() => { setVersion((v) => v + 1); setTx(null); }}>Actualizar datos en Stellar</button>}
    </div>}
    {create ? <NewDelivery account={account} busy={stopped} cancel={() => setCreate(false)} create={(input) => void run(input)} /> : selected ? <>
      <div className="project-links"><button type="button" className="link" disabled={busy} onClick={() => show(null)}>‹ Todos los proyectos</button><button className="link" type="button" disabled={busy} onClick={() => setVersion((v) => v + 1)}>Actualizar</button></div>
      {detailError && <p className="login-error" role="alert">{detailError}</p>}
      {!detail && !detailError && <p role="status">Leyendo la entrega #{selected}…</p>}
      {detail && <>
        <article className="pcard"><div className="head"><div className="txt"><h2 className="nm">{name(detail)}</h2><div className="who">Entrega #{detail.id} · {owner ? "Administrás el trato" : share ? "Estás en el reparto" : "Vista del trato"}</div></div><span className="chip">{states[detail.status] ?? detail.status}</span></div>
          <div className="fig"><strong className="big">{detail.price_usdc} {TOKEN_SYMBOL}</strong></div>
          <p className="of">Cobrado: {detail.paid_out_usdc} {TOKEN_SYMBOL} · {detail.claimed_count} de {detail.splits.length} cuentas</p>
          <div className="bar"><i style={{ width: `${detail.claimed_pct}%` }} /></div>
          <ul className="project-split-list">{detail.splits.map((s) => <li key={s.collaborator}><span className="mono" title={s.collaborator}>{s.collaborator === account.direccion ? "Vos" : short(s.collaborator)}</span><span>{s.pct}%</span><strong>{s.amount_usdc} {TOKEN_SYMBOL}</strong></li>)}</ul>
          {detail.payer && <p className="of">Depositó: {detail.payer === account.direccion ? "vos" : short(detail.payer)}</p>}
          {detail.status === "Created" && <button type="button" className="primary-btn" disabled={stopped} onClick={() => transaction("pay")}>{owner ? "Depositar con mi cuenta" : `Depositar ${detail.price_usdc} ${TOKEN_SYMBOL}`}</button>}
          {detail.status === "Created" && owner && <p className="of">Podés depositar vos o pasarle el enlace a quien vaya a pagar.</p>}
          {detail.status === "Paid" && share && claimed === false && <button type="button" className="primary-btn" disabled={stopped} onClick={() => transaction("claim")}>Cobrar mi parte</button>}
          {detail.status === "Paid" && share && claimed === true && <p className="of">Tu parte ya fue cobrada.</p>}
          {detail.status === "Paid" && share && claimed === null && !detailError && <p className="of">Consultando tu cobro…</p>}
          {detail.status === "Paid" && owner && detail.claimed_bps === 10000 && <button type="button" className="primary-btn" disabled={stopped} onClick={() => transaction("close")}>Cerrar entrega</button>}
          <a className="link" href={EXPLORER_CONTRACT} target="_blank" rel="noreferrer">Ver contrato en el explorador</a>
        </article>
        {confirmation && <div className="pcard project-result" aria-label="Confirmar operación"><strong>{confirmation.action === "pay" ? `¿Depositar ${detail.price_usdc} ${TOKEN_SYMBOL}?` : confirmation.action === "claim" ? "¿Cobrar tu parte de esta entrega?" : "¿Cerrar esta entrega?"}</strong><p>Se firma con {account.nombre} en testnet. No usa dinero real.</p>{confirmation.action === "pay" && owner && <p>El depósito sale de la misma cuenta que creó la entrega.</p>}<div className="project-links"><button className="primary-btn" type="button" disabled={stopped} onClick={() => void run(confirmation)}>Confirmar</button><button className="link" type="button" onClick={() => setConfirmation(null)}>Cancelar</button></div></div>}
        {(owner || share) && <article className="pcard">
          <h2 className="nm">Entrega del trabajo · registro local</h2>
          <p className="of">Esto se guarda solo en este navegador. No se comparte ni cambia el contrato. El depósito habilita el cobro sin esperar esta aprobación.</p>
          {share && !review.delivered.includes(account.direccion) && !final(detail) && <button className="link" type="button" onClick={() => changeReview({ delivered: [...review.delivered, account.direccion], approved: false })}>Marcar como entregada</button>}
          {review.delivered.length > 0 && <p className="of">{review.delivered.length} {review.delivered.length === 1 ? "parte marcada" : "partes marcadas"} como entregada{review.delivered.length === 1 ? "" : "s"} en este navegador.</p>}
          {owner && review.delivered.length > 0 && !review.approved && !final(detail) && <button className="link" type="button" onClick={() => changeReview({ ...review, approved: true })}>Aprobar en este navegador</button>}
          {review.approved && <p className="of">Aprobada en este navegador.</p>}
          {reviewMessage && <p role="status" className="of">{reviewMessage}</p>}
        </article>}
      </>}
    </> : <>
      <div className="project-links"><button className="primary-btn" type="button" disabled={stopped} onClick={() => setCreate(true)}>Nueva entrega</button><button className="link" type="button" disabled={busy} onClick={() => setVersion((v) => v + 1)}>Actualizar</button></div>
      <form className="pcard project-find" onSubmit={(e) => { e.preventDefault(); const id = Number(deliveryId); if (Number.isSafeInteger(id) && id > 0) show(id); }}><label className="field"><span>Número de entrega</span><input type="number" required min={1} step={1} value={deliveryId} onChange={(e) => setDeliveryId(e.target.value)} placeholder="Ej. 17" /></label><button type="submit" className="link" disabled={busy}>Abrir entrega</button></form>
      {listing && <p role="status">Leyendo proyectos en Stellar testnet…</p>}
      {listError && <p className="login-error" role="alert">{listError}</p>}
      {!listing && !listError && !rows.length && <p className="screen-sub">Todavía no aparecen entregas para tu cuenta. Podés abrir una por número.</p>}
      {([
        ["En el reparto", rows.filter((d) => !final(d) && d.owner !== account.direccion && d.splits.some((s) => s.collaborator === account.direccion))],
        ["Administro los pagos", rows.filter((d) => !final(d) && d.owner === account.direccion)],
        ["Depósitos que hice", rows.filter((d) => !final(d) && d.payer === account.direccion && d.owner !== account.direccion && !d.splits.some((s) => s.collaborator === account.direccion))],
        ["Cerradas o reembolsadas", rows.filter(final)],
      ] as const).map(([heading, group]) => group.length > 0 && <section key={heading} className="project-group"><h2 className="label">{heading}</h2>{group.map((d) => <ProjectCard key={d.id} d={d} onClick={() => show(d.id)} />)}</section>)}
    </>}
  </div>;
}

export default function Proyectos() {
  const account = useCuenta();
  const [login, setLogin] = useState(false);
  return <div className="app grad-page project-container"><Topbar /><main className="main"><div className="proy">
    {account ? <ProjectWorkspace key={account.id} account={account} /> : <div className="main project-live"><h1 className="screen-title">Proyectos</h1><p className="screen-sub">Entrá para ver tus entregas y firmar en Stellar testnet.</p><button className="primary-btn" type="button" onClick={() => setLogin(true)}>Entrar a Trato</button><Link href="/" className="link">Volver a Inicio</Link></div>}
  </div></main><Tabbar active="proyectos" />{login && !account && <Login onPick={() => setLogin(false)} />}</div>;
}
