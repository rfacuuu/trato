"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Tabbar, Topbar } from "@/components/chrome";
import Login from "@/components/login";
import Onboarding from "@/components/onboarding";
import Tour, { marcarTourVisto, olvidarTour, tourVisto, type PasoTour } from "@/components/tour";
import RolGate from "@/components/rol-gate";
import { CUENTAS, useCuenta, type Cuenta } from "@/lib/accounts";
import {
  CONTRACT_ID,
  EXPLORER_CONTRACT,
  readClaimed,
  readDelivery,
  readOwnerDeliveries,
  readReputacion,
  type DeliveryView,
  type Reputacion,
} from "@/lib/trato";
import { TransactionError, confirmDelivery, runDeliveryAction, transactionLink, type DeliveryAction } from "@/lib/delivery-actions";
import { aNumero, pesos, useCotizacion } from "@/lib/rates";
import { NOMBRE_ROL, useRol } from "@/lib/roles";
import { cobrarEnLote } from "@/lib/lote";
import { esPrueba } from "@/lib/entregas-de-prueba";
import "./proyectos.css";

const PASOS_TOUR: PasoTour[] = [
  {
    selector: '[data-tour="precio"]',
    titulo: "La plata queda en el contrato",
    texto: "El cliente deposita y la plata queda acá, en el contrato, hasta que la entrega se hace. No pasa por la cuenta de nadie.",
  },
  {
    selector: '[data-tour="reparto"]',
    titulo: "Cada uno con su parte",
    texto: "El reparto dice quién hizo qué y cuánto le toca. Cada socio cobra su parte por separado, sin depender de quien juntó la plata.",
  },
  {
    selector: '[data-tour="registro"]',
    titulo: "Entregar y aprobar",
    texto: "Cada parte marca que entregó y el dueño aprueba. Esto queda en este navegador: el depósito habilita el cobro igual.",
  },
  {
    selector: '[data-tour="acciones"]',
    titulo: "Cobrar y cerrar",
    texto: "Acá se firma cada paso: depositar, cobrar y cerrar. Con la entrega depositada, cada socio cobra su parte y el dueño cierra cuando están todas.",
  },
];

const states: Record<string, string> = { Created: "Esperando depósito", Paid: "Depositada", Closed: "Cerrada", Refunded: "Reembolsada" };
const name = (d: DeliveryView) => d.metadata_text || `Entrega #${d.id}`;
const short = (a: string) => `${a.slice(0, 6)}…${a.slice(-5)}`;
const decimalPercent = (value: string) => /^\d{1,3}(?:[.,]\d{1,2})?$/.test(value) ? Math.round(Number(value.replace(",", ".")) * 100) : 0;
const description = (error: unknown) => error instanceof Error ? error.message : "Ocurrió un error.";
type Review = { delivered: string[]; approved: boolean };
const noReview: Review = { delivered: [], approved: false };
const reviewKey = (id: number) => `trato.proyectos.review.${CONTRACT_ID}.${id}`;

/**
 * La última lista que se vio, guardada en este navegador. La cadena tarda varios segundos en
 * contestar ocho entregas; con esto la pantalla abre con lo de la última visita y se refresca
 * atrás. Los cobros y depósitos igual se validan contra la cadena antes de firmar, así que una
 * fila vieja no puede mover plata: solo se ve un instante.
 */
const listaKey = (direccion: string) => `trato.proyectos.lista.${CONTRACT_ID}.${direccion}`;
function leerLista(direccion: string): { filas: DeliveryView[]; cuando: number } | null {
  try {
    const crudo = localStorage.getItem(listaKey(direccion));
    if (!crudo) return null;
    const datos = JSON.parse(crudo) as { filas?: DeliveryView[]; cuando?: number };
    return Array.isArray(datos?.filas) && datos.filas.length ? { filas: datos.filas, cuando: Number(datos.cuando) || 0 } : null;
  } catch {
    return null;
  }
}
function guardarLista(direccion: string, filas: DeliveryView[]) {
  try {
    localStorage.setItem(listaKey(direccion), JSON.stringify({ filas: filas.slice(0, 24), cuando: Date.now() }));
  } catch {
    /* sin storage se abre con la cadena, como antes */
  }
}
function readReview(id: number): Review {
  try { return JSON.parse(localStorage.getItem(reviewKey(id)) ?? "null") ?? noReview; }
  catch { return noReview; }
}


/** El bloque mientras lee o actualiza: barras redondeadas en el lugar del contenido, la banda de luz
 *  cruzando. Violeta de la app, marcado, sin salirse de la paleta. */
function BarrasCargando({ etiqueta, filas = 3 }: { etiqueta: string; filas?: number }) {
  return (
    <div className="pcard bloque-cargando barriendo" role="status" aria-label={etiqueta}>
      {Array.from({ length: filas }).map((_, i) => (
        <div className="sk-fila" key={i}>
          <span className="sk sk-av" />
          <span className="sk-grupo">
            <span className="sk sk-line" style={{ width: i === 1 ? "44%" : "68%" }} />
            <span className="sk sk-short" />
          </span>
          <span className="sk sk-amt" />
        </div>
      ))}
    </div>
  );
}

/** El monto grande del detalle: se toca y pasa de dólares a pesos, como en las tarjetas. */
function MontoFlip({ usdc, ars }: { usdc: string; ars: number }) {
  const [enPesos, setEnPesos] = useState(false);
  return <button type="button" className="monto" aria-pressed={enPesos}
    aria-label={enPesos ? "Ver el monto en dólares" : "Ver el monto en pesos"}
    onClick={() => setEnPesos((v) => !v)}>
    <strong key={enPesos ? "ars" : "usd"} className={enPesos ? "big entra-ars" : "big entra-usd"}>{enPesos ? `$ ${pesos(aNumero(usdc), ars)}` : `$${usdc}`}</strong>
    <span className="moneda">{enPesos ? "ARS" : "TST"}</span>
  </button>;
}

function ProjectCard({ d, ars, onClick }: { d: DeliveryView; ars: number; onClick: () => void }) {
  // Tocar el monto lo pasa a pesos y lo vuelve a dólares. La moneda se dice al lado, sin otra línea.
  const [enPesos, setEnPesos] = useState(false);
  return <div className="pcard project-row" role="button" tabIndex={0}
    onClick={onClick}
    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } }}>
    <div className="head"><div className="txt"><div className="nm">{name(d)}</div><div className="who">#{d.id} · {d.splits.length} en el reparto</div></div>
      <span className={d.status === "Paid" ? "chip ok" : "chip"}>{states[d.status] ?? d.status}</span></div>
    <div className="fig">
      <button type="button" className="monto" aria-pressed={enPesos}
        aria-label={enPesos ? "Ver el monto en dólares" : "Ver el monto en pesos"}
        onClick={(e) => { e.stopPropagation(); setEnPesos((v) => !v); }}>
        <span key={enPesos ? "ars" : "usd"} className={enPesos ? "big entra-ars" : "big entra-usd"}>{enPesos ? `$ ${pesos(aNumero(d.paid_out_usdc), ars)}` : `$${d.paid_out_usdc}`}</span>
        <span className="moneda">{enPesos ? "ARS" : "TST"}</span>
      </button>
      <span className="of">de {enPesos ? `$ ${pesos(aNumero(d.price_usdc), ars)}` : `$${d.price_usdc}`}</span>
    </div>
    <div className="bar"><i style={{ width: `${d.claimed_pct}%` }} /></div>
  </div>;
}

function ReputacionCard({ address }: { address: string }) {
  const [rep, setRep] = useState<Reputacion | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let vivo = true;
    setRep(null);
    setError("");
    readReputacion(address)
      .then((r) => { if (vivo) setRep(r); })
      .catch(() => { if (vivo) setError("No pude leer la reputación de esta cuenta en la cadena."); });
    return () => { vivo = false; };
  }, [address]);
  return <article className="pcard">
    <div className="head"><div className="txt"><h2 className="nm">Reputación del que arma el trato</h2>
      <div className="who">Leída de la cadena, sin login. Se puede compartir con el cliente.</div></div></div>
    {error && <p className="login-error" role="alert">{error}</p>}
    {!rep && !error && <p className="of" role="status">Leyendo…</p>}
    {rep && <>
      <div className="rep-grid">
        <div className="rep-cell"><div className="n">{rep.cerradas}</div><div className="k">cerradas</div></div>
        <div className="rep-cell"><div className="n">{rep.depositadas}</div><div className="k">con depósito</div></div>
        <div className="rep-cell"><div className="n">{rep.clientes}</div><div className="k">clientes</div></div>
      </div>
      <div className="fig"><span className="big">${rep.cobrado_usdc}</span><span className="of">cobrados en total</span></div>
      <p className="of">{rep.entregas} {rep.entregas === 1 ? "entrega creada" : "entregas creadas"}{rep.desde ? ` · desde ${rep.desde}` : ""}.</p>
    </>}
  </article>;
}

function NewDelivery({ account, busy, cancel, create }: { account: Cuenta; busy: boolean; cancel: () => void; create: (input: DeliveryAction) => void }) {
  const other = CUENTAS.find((a) => a.id !== account.id)!;
  const { ars } = useCotizacion();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [splits, setSplits] = useState([{ address: account.direccion, pct: "60" }, { address: "", pct: "40" }]);
  const [validation, setValidation] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    const next = splits.map((s) => ({ address: s.address.trim().toUpperCase(), bps: decimalPercent(s.pct) }));
    if (new TextEncoder().encode(title.trim()).length > 32) return setValidation("El título no puede superar 32 bytes.");
    if (next.some((s) => !/^G[A-Z2-7]{55}$/.test(s.address) || s.bps <= 0) || new Set(next.map((s) => s.address)).size !== next.length || next.reduce((n, s) => n + s.bps, 0) !== 10_000) {
      return setValidation("Ingresá cuentas distintas y porcentajes positivos que sumen 100%.");
    }
    setValidation("");
    create({ action: "create_delivery", title: title.trim(), price: price.trim(), splits: next });
  }
  const enPesos = aNumero(price);
  return <form className="pcard project-forms" onSubmit={submit}>
    <h2 className="nm">Nueva entrega</h2>
    <label className="field"><span>Nombre de la entrega</span><input required maxLength={32} value={title} onChange={(e) => setTitle(e.target.value)} /></label>
    <label className="field"><span>Precio</span><input required inputMode="decimal" placeholder="0,01" value={price} onChange={(e) => setPrice(e.target.value)} />
      {enPesos > 0 ? <span className="ars">≈ $ {pesos(enPesos, ars)} ARS</span> : null}
    </label>
    {splits.map((s, i) => <div className="project-split-fields" key={i}>
      <label className="field"><span>Cuenta {i + 1}</span><input required className="mono" value={s.address} placeholder="Dirección de cuenta" onChange={(e) => setSplits((all) => all.map((x, j) => j === i ? { ...x, address: e.target.value } : x))} /></label>
      <label className="field"><span>Porcentaje</span><input required inputMode="decimal" value={s.pct} onChange={(e) => setSplits((all) => all.map((x, j) => j === i ? { ...x, pct: e.target.value } : x))} /></label>
    </div>)}
    <div className="project-links">
      <button type="button" className="link" disabled={busy || splits.length > 9} onClick={() => setSplits([...splits, { address: "", pct: "" }])}>Agregar parte</button>
      <button type="button" className="link" disabled={busy || splits.length < 2} onClick={() => setSplits(splits.slice(0, -1))}>Quitar última</button>
      {splits.length === 2 && !splits[1].address && <button type="button" className="link" disabled={busy} onClick={() => setSplits([splits[0], { ...splits[1], address: other.direccion }])}>Usar {other.nombre} para la otra parte</button>}
    </div>
    {validation && <p role="alert" className="login-error">{validation}</p>}
    <button type="submit" className="primary-btn" disabled={busy}>Crear la entrega</button>
    <button type="button" className="link" disabled={busy} onClick={cancel}>Cancelar</button>
  </form>;
}

function ProjectWorkspace({ account }: { account: Cuenta }) {
  const [rol, setRol] = useRol();
  const { ars } = useCotizacion();
  const [onboarding, setOnboarding] = useState(false);
  const [tour, setTour] = useState(false);
  // La entrega pendiente sobre la que se abre el recorrido del jurado, si corresponde abrirlo.
  const [tourPendiente, setTourPendiente] = useState<number | null>(null);
  const [rows, setRows] = useState<DeliveryView[]>([]);
  // Modo demo: si se muestran también las entregas de prueba (ver lib/demo.ts y el README).
  const [verPruebas, setVerPruebas] = useState(false);
  const [listing, setListing] = useState(true);
  const [grupoActivo, setGrupoActivo] = useState<string | null>(null);
  const pillsRef = useRef<HTMLDivElement | null>(null);
  const [hayMasPills, setHayMasPills] = useState(false);
  const [refrescando, setRefrescando] = useState(false);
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
  const [cobrables, setCobrables] = useState<number[]>([]);
  const [lote, setLote] = useState<{ total: number; hecho: number } | null>(null);
  const [copiado, setCopiado] = useState("");
  const lock = useRef(false);
  const findRef = useRef<HTMLFormElement>(null);
  const [tx, setTx] = useState<{ text: string; hash?: string; uncertain?: boolean; error?: boolean } | null>(null);
  const pendingAction = useRef<DeliveryAction | null>(null);

  useEffect(() => {
    const value = Number(new URLSearchParams(location.search).get("entrega"));
    if (Number.isSafeInteger(value) && value > 0) setSelected(value);
  }, []);

  useEffect(() => {
    let current = true;
    const cache = leerLista(account.direccion);
    if (cache) {
      setRows(cache.filas);
      setListing(false);
      setRefrescando(true);
    } else {
      setListing(true);
      setRefrescando(false);
    }
    setListError("");
    (async () => {
      const owners = await Promise.allSettled(CUENTAS.map((a) => readOwnerDeliveries(a.direccion)));
      const ids = [...new Set(owners.flatMap((result) => result.status === "fulfilled" ? result.value : []))].sort((a, b) => b - a);
      const batch: PromiseSettledResult<DeliveryView>[] = [];
      for (let i = 0; i < ids.length && current; i += 8) batch.push(...await Promise.allSettled(ids.slice(i, i + 8).map(readDelivery)));
      if (!current) return;
      const filas = batch.flatMap((r) => r.status === "fulfilled" ? [r.value] : []).filter((d) => d.owner === account.direccion || d.payer === account.direccion || d.splits.some((s) => s.collaborator === account.direccion));
      setRows(filas);
      setListing(false);
      setRefrescando(false);
      guardarLista(account.direccion, filas);
      // El recorrido del jurado se abre solo la primera vez, sobre una entrega pendiente: los pasos
      // hablan del contrato y del reparto, y eso se ve en la ficha. Acá solo se anota cuál es la
      // entrega; el efecto de abajo espera a que el rol esté elegido para no abrirse encima.
      if (!tourVisto() && !new URLSearchParams(location.search).get("entrega")) {
        const pendiente = filas.find((d) => d.status === "Created" && !esPrueba(d.id));
        if (pendiente) {
          show(pendiente.id);
          setTourPendiente(pendiente.id);
        }
      }
      if (owners.some((r) => r.status === "rejected") || batch.some((r) => r.status === "rejected")) setListError("No pude leer parte de la lista. Podés actualizar o abrir una entrega por número.");
      // Lo que se puede cobrar de una: entregas depositadas donde esta cuenta está en el reparto y
      // todavía no cobró. Se pregunta a la cadena, no al navegador.
      const candidatas = filas.filter((d) => d.status === "Paid" && d.splits.some((s) => s.collaborator === account.direccion)).slice(0, 10);
      if (!candidatas.length) { if (current) setCobrables([]); return; }
      const estados = await Promise.allSettled(candidatas.map((d) => readClaimed(d.id, account.direccion)));
      if (!current) return;
      setCobrables(candidatas.filter((_, i) => estados[i].status === "fulfilled" && estados[i].value === false).map((d) => d.id));
    })();
    return () => { current = false; };
  }, [account.direccion, version]);

  // El recorrido espera a que haya rol elegido y a que el onboarding esté cerrado: así también se
  // abre cuando el rol se elige en esta misma pantalla, no solo cuando ya venía guardado.
  useEffect(() => {
    if (tourPendiente === null) return;
    if (rol === undefined || rol === null) return;
    if (onboarding || tour) return;
    if (tourVisto()) return;
    const id = window.setTimeout(() => setTour(true), 700);
    return () => window.clearTimeout(id);
  }, [tourPendiente, rol, onboarding, tour]);

  useEffect(() => {
    let current = true;
    setDetail(null);
    setClaimed(null);
    setDetailError("");
    setReviewMessage("");
    setCopiado("");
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
    }).catch(() => { if (current) setDetailError("No pude leer esa entrega. Revisá el número o actualizá."); });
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
    setTx({ text: "Confirmada.", hash });
    setVersion((v) => v + 1);
    if (action?.action === "create_delivery" && Number.isSafeInteger(Number(value)) && Number(value) > 0) show(Number(value));
  }
  async function run(action: DeliveryAction) {
    if (lock.current) return;
    lock.current = true;
    pendingAction.current = action;
    setBusy(true);
    setConfirmation(null);
    setTx({ text: "Preparando la transacción…" });
    try {
      const result = await runDeliveryAction(action, (hash) => setTx({ text: "Recibida. Esperando la confirmación…", hash }));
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
  async function cobrarTodo() {
    if (lock.current || !cobrablesVisibles.length) return;
    lock.current = true;
    setBusy(true);
    setConfirmation(null);
    setLote({ total: cobrablesVisibles.length, hecho: 0 });
    setTx({ text: `Cobrando ${cobrablesVisibles.length} ${cobrablesVisibles.length === 1 ? "entrega" : "entregas"} en orden…` });
    try {
      const resultados = await cobrarEnLote(
        cobrablesVisibles,
        async (id) => {
          const r = await runDeliveryAction({ action: "claim", id }, (hash) => setTx({ text: `Cobrando la entrega #${id}…`, hash }));
          return { hash: r.hash };
        },
        {
          yaCobrada: (id) => readClaimed(id, account.direccion),
          esIncierto: (error) => error instanceof TransactionError && error.uncertain,
          alAvanzar: (hecho, total) => setLote({ total, hecho }),
        },
      );
      const cobradas = resultados.filter((r) => r.estado === "cobrada");
      const fallas = resultados.filter((r) => r.estado === "error" || r.estado === "sin-confirmar");
      setTx({
        text: cobradas.length
          ? `${cobradas.length} de ${resultados.length} cobradas${fallas.length ? ` · ${fallas.length} sin cobrar: ${fallas[0].mensaje ?? ""}` : "."}`
          : `No se cobró ninguna: ${fallas[0]?.mensaje ?? "no había nada pendiente"}.`,
        hash: cobradas[cobradas.length - 1]?.hash,
        error: cobradas.length === 0,
        uncertain: resultados.some((r) => r.estado === "sin-confirmar"),
      });
    } finally {
      setLote(null);
      lock.current = false;
      setBusy(false);
      setVersion((v) => v + 1);
    }
  }
  async function copiarEnlace(id: number) {
    const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const enlace = `${location.origin}${base}/proyectos/?entrega=${id}`;
    try {
      await navigator.clipboard.writeText(enlace);
      setCopiado("Enlace copiado. Se lo podés pasar a quien paga.");
    } catch {
      setCopiado(enlace);
    }
  }

  const final = (d: DeliveryView) => d.status === "Closed" || d.status === "Refunded";
  const owner = detail?.owner === account.direccion;
  const share = detail?.splits.find((s) => s.collaborator === account.direccion);
  const stopped = busy || Boolean(tx?.uncertain);
  const transaction = (action: "pay" | "claim" | "close") => {
    if (!detail || stopped) return;
    setConfirmation(action === "pay" ? { action, id: detail.id, expectedPrice: detail.price_raw } : { action, id: detail.id });
  };
  // Modo demo: la lista y los cobros dejan afuera las entregas de prueba salvo que se pidan.
  const ocultas = rows.filter((d) => esPrueba(d.id)).length;
  const visibles = verPruebas ? rows : rows.filter((d) => !esPrueba(d.id));
  const cobrablesVisibles = verPruebas ? cobrables : cobrables.filter((id) => !esPrueba(id));
  const grupos = [
    ["En el reparto", visibles.filter((d) => !final(d) && d.owner !== account.direccion && d.splits.some((s) => s.collaborator === account.direccion))],
    ["Administro los pagos", visibles.filter((d) => !final(d) && d.owner === account.direccion)],
    ["Depósitos que hice", visibles.filter((d) => !final(d) && d.payer === account.direccion && d.owner !== account.direccion && !d.splits.some((s) => s.collaborator === account.direccion))],
    ["Cerradas o reembolsadas", visibles.filter(final)],
  ] as const;
  const orden = rol === "cliente"
    ? ["Depósitos que hice", "En el reparto", "Administro los pagos", "Cerradas o reembolsadas"]
    : ["Administro los pagos", "En el reparto", "Depósitos que hice", "Cerradas o reembolsadas"];
  const gruposOrdenados = [...grupos].sort((a, b) => orden.indexOf(a[0]) - orden.indexOf(b[0]));

  const gruposConItems = gruposOrdenados.filter(([, g]) => g.length > 0);
  const pillActiva = gruposConItems.some(([h]) => h === grupoActivo) ? grupoActivo : gruposConItems[0]?.[0] ?? null;

  // Aviso de que hay más pills: se muestra la sombra del borde mientras quede scroll a la derecha.
  useEffect(() => {
    const medir = () => {
      const el = pillsRef.current;
      if (!el) return;
      setHayMasPills(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [gruposConItems.length, listing]);

  return <div className="main project-live">
    <header><h1 className="screen-title">Proyectos</h1>
      <p className="screen-sub">{account.nombre} · {short(account.direccion)}{rol ? ` · ${NOMBRE_ROL[rol]}` : ""}</p>
      <div className="project-links rol-links">
        <button type="button" className="link rol-link" onClick={() => setOnboarding(true)}>Cambiar rol</button>
        <button type="button" className="link rol-link" onClick={() => { olvidarTour(); setTour(true); }}>Ayuda</button>
      </div>
    </header>
    {tx && <div className="pcard project-result" role={tx.error ? "alert" : "status"}>{tx.text}
      {tx.hash && <a className="link" href={transactionLink(tx.hash)} target="_blank" rel="noreferrer">Ver transacción · {short(tx.hash)}</a>}
      {tx.hash && tx.uncertain && <button className="link" disabled={busy} onClick={() => void verify(tx.hash!)}>Consultar confirmación</button>}
      {!tx.hash && tx.uncertain && <button className="link" disabled={busy} onClick={() => { setVersion((v) => v + 1); setTx(null); }}>Actualizar datos</button>}
    </div>}
    {lote && <div className="pcard lote" role="status"><strong>Cobrando {lote.hecho} de {lote.total}</strong>
      <div className="bar"><i style={{ width: `${lote.total ? Math.round((lote.hecho / lote.total) * 100) : 0}%` }} /></div>
      <p className="of">Una firma por entrega: el contrato paga de a una cuenta. No cierres esta pantalla.</p>
    </div>}
    {create ? <NewDelivery account={account} busy={stopped} cancel={() => setCreate(false)} create={(input) => void run(input)} /> : selected ? <>
      <div className="project-links"><button type="button" className="link" disabled={busy} onClick={() => show(null)}>‹ Todos los proyectos</button><button className="link" type="button" disabled={busy} onClick={() => setVersion((v) => v + 1)}>Actualizar</button></div>
      {detailError && <p className="login-error" role="alert">{detailError}</p>}
      {!detail && !detailError && <p role="status">Leyendo la entrega #{selected}…</p>}
      {detail && <>
        <article className="pcard"><div className="head"><div className="txt"><h2 className="nm">{name(detail)}</h2><div className="who">{owner ? "Administrás el trato" : share ? "Estás en el reparto" : "Vista del trato"}</div></div><span className="chip">{states[detail.status] ?? detail.status}</span></div>
          <div className="fig" data-tour="precio"><MontoFlip usdc={detail.price_usdc} ars={ars} /></div>
          <p className="of">Cobrado: ${detail.paid_out_usdc} · {detail.claimed_count} de {detail.splits.length} cuentas</p>
          <div className="bar"><i style={{ width: `${detail.claimed_pct}%` }} /></div>
          <ul className="project-split-list" data-tour="reparto">{detail.splits.map((s) => <li key={s.collaborator}><span className="mono" title={s.collaborator}>{s.collaborator === account.direccion ? "Vos" : short(s.collaborator)}</span><span>{s.pct}%</span><strong>${s.amount_usdc}</strong></li>)}</ul>
          {detail.payer && <p className="of">Depositó: {detail.payer === account.direccion ? "vos" : short(detail.payer)}</p>}
          <div data-tour="acciones">
          {detail.status === "Created" && <button type="button" className="primary-btn" disabled={stopped} onClick={() => transaction("pay")}>{rol === "cliente" ? `Pagar $${detail.price_usdc}` : owner ? "Depositar con mi cuenta" : `Depositar $${detail.price_usdc}`}</button>}
          {detail.status === "Created" && owner && <p className="of">Podés depositar vos o pasarle el enlace a quien vaya a pagar.</p>}
          {detail.status === "Created" && <button type="button" className="link" onClick={() => void copiarEnlace(detail.id)}>Copiar enlace para pagar</button>}
          {copiado && <p className="of" role="status">{copiado}</p>}
          {detail.status === "Paid" && share && claimed === false && <button type="button" className="primary-btn" disabled={stopped} onClick={() => transaction("claim")}>Cobrar mi parte</button>}
          {detail.status === "Paid" && share && claimed === true && <p className="of">Tu parte ya fue cobrada.</p>}
          {detail.status === "Paid" && share && claimed === null && !detailError && <p className="of">Consultando tu cobro…</p>}
          {detail.status === "Paid" && owner && detail.claimed_bps === 10000 && <button type="button" className="primary-btn" disabled={stopped} onClick={() => transaction("close")}>Cerrar entrega</button>}
          </div>
          <details className="tech"><summary>Opciones técnicas</summary>
            <p className="of">Entrega #{detail.id} · contrato <span className="mono">{short(CONTRACT_ID)}</span></p>
            <p className="of">Hash de metadata <span className="mono">{detail.metadata_hash.slice(0, 24)}…</span></p>
            <a className="link" href={EXPLORER_CONTRACT} target="_blank" rel="noreferrer">Ver contrato en el explorador</a>
          </details>
        </article>
        {confirmation && <div className="pcard project-result" aria-label="Confirmar operación"><strong>{confirmation.action === "pay" ? `¿Depositar $${detail.price_usdc}?` : confirmation.action === "claim" ? "¿Cobrar tu parte de esta entrega?" : "¿Cerrar esta entrega?"}</strong><p>Se firma con {account.nombre}. No usa dinero real.</p>{confirmation.action === "pay" && owner && <p>El depósito sale de la misma cuenta que creó la entrega.</p>}<div className="project-links"><button className="primary-btn" type="button" disabled={stopped} onClick={() => void run(confirmation)}>Confirmar</button><button className="link" type="button" onClick={() => setConfirmation(null)}>Cancelar</button></div></div>}
        {(owner || share) && <ReputacionCard address={detail.owner} />}
        {(owner || share) && <article className="pcard" data-tour="registro">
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
      <div className="project-links">
        {rol === "cliente"
          ? <button className="primary-btn" type="button" disabled={stopped} onClick={() => { findRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); findRef.current?.querySelector("input")?.focus(); }}>Pagar una entrega</button>
          : <button className="primary-btn" type="button" disabled={stopped} onClick={() => setCreate(true)}>Nueva entrega</button>}
        {cobrablesVisibles.length > 0 && <button className="link cobrar-todo" type="button" disabled={stopped} onClick={() => void cobrarTodo()}>Cobrar todo ({cobrablesVisibles.length})</button>}
        {rol === "equipo" && <button className="link" type="button" disabled={stopped} onClick={() => { findRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); findRef.current?.querySelector("input")?.focus(); }}>Pagar una entrega</button>}
        <button className="link" type="button" disabled={busy} onClick={() => setVersion((v) => v + 1)}>Actualizar</button>
      </div>
      {cobrablesVisibles.length > 0 && <p className="of">Tenés {cobrablesVisibles.length} {cobrablesVisibles.length === 1 ? "cobro pendiente" : "cobros pendientes"}: se firman de a uno, en orden.</p>}
      {!listing && ocultas > 0 && <p className="of demo-pruebas">
        {verPruebas
          ? <>Mostrando también las {ocultas} entregas de prueba. <button className="link" type="button" onClick={() => setVerPruebas(false)}>Ocultarlas</button></>
          : <>Vista de demo: sin las {ocultas} entregas de prueba. <button className="link" type="button" onClick={() => setVerPruebas(true)}>Ver también las de prueba</button></>}
      </p>}
      <form ref={findRef} className="pcard project-find" onSubmit={(e) => { e.preventDefault(); const id = Number(deliveryId); if (Number.isSafeInteger(id) && id > 0) show(id); }}><label className="field"><span>Número de entrega</span><input type="number" required min={1} step={1} value={deliveryId} onChange={(e) => setDeliveryId(e.target.value)} placeholder="Ej. 17" /></label><button type="submit" className="link" disabled={busy}>Abrir entrega</button></form>
      {listing && <BarrasCargando etiqueta="Leyendo proyectos" />}
      {listError && <p className="login-error" role="alert">{listError}</p>}
      {!listing && !listError && !rows.length && <p className="screen-sub">Todavía no aparecen entregas para tu cuenta. Podés abrir una por número.</p>}
      {refrescando ? (
        <BarrasCargando etiqueta="Actualizando" filas={2} />
      ) : (
        <>
          {gruposConItems.length > 1 && <div className={hayMasPills ? "grupo-pills-wrap hay-mas" : "grupo-pills-wrap"}>
            <div className="grupo-pills" role="tablist" aria-label="Grupos de proyectos" ref={pillsRef} onScroll={() => {
              const el = pillsRef.current;
              if (el) setHayMasPills(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
            }}>
              {gruposConItems.map(([heading, group]) => (
                <button key={heading} type="button" role="tab" aria-selected={heading === pillActiva}
                  className={heading === pillActiva ? "grupo-pill on" : "grupo-pill"}
                  onClick={() => setGrupoActivo(heading)}>
                  {heading}<span className="n">{group.length}</span>
                </button>
              ))}
            </div>
          </div>}
          <div className="project-lista">
            {gruposConItems.filter(([h]) => h === pillActiva).map(([heading, group]) => <section key={heading} className="project-group">{group.map((d) => <ProjectCard key={d.id} d={d} ars={ars} onClick={() => show(d.id)} />)}</section>)}
          </div>
        </>
      )}
    </>}
    <RolGate />
    {onboarding && <Onboarding actual={rol ?? null} onDone={() => setOnboarding(false)} />}
    {tour && <Tour pasos={PASOS_TOUR} onDone={() => { setTour(false); }} />}
  </div>;
}

export default function Proyectos() {
  const account = useCuenta();
  const [login, setLogin] = useState(false);
  return <div className="app grad-page project-container"><Topbar /><main className="main"><div className="proy">
    {account ? <ProjectWorkspace key={account.id} account={account} /> : <div className="main project-live"><h1 className="screen-title">Proyectos</h1><p className="screen-sub">Entrá para ver tus entregas y firmar.</p><button className="primary-btn" type="button" onClick={() => setLogin(true)}>Entrar a Trato</button><Link href="/" className="link">Volver a Inicio</Link></div>}
  </div></main><Tabbar active="proyectos" />{login && !account && <Login onPick={() => setLogin(false)} />}</div>;
}
