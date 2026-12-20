"use client";

/**
 * Lo que abre la foto de perfil: quién sos y con qué cuenta. Lo técnico (red, contrato, código,
 * modelo) vive abajo, colapsado, porque no es lo primero que alguien quiere ver.
 */

import { Card, ChevronLeft, Copy, ExternalLink } from "@wonder-design/icons-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { GithubMark, StellarMark, UsdcMark } from "@/components/marks";
import { cambiarJurado, estadoJurado, salir as salirCuenta, useCuenta, useSesion } from "@/lib/accounts";
import { useSaldo } from "@/lib/use-saldo";
import { hasProxy, MODEL, saveKey, storedKey } from "@/lib/demo";
import { CONTRACT_ID, EXPLORER_CONTRACT, readReputacion, readToken, type Reputacion } from "@/lib/trato";
import { guardarCotizacion, useCotizacion } from "@/lib/rates";

const REPO = "https://github.com/rfacuuu/trato";

const PERFIL_NOMBRE = "Facundo";
const PERFIL_COMPLETO = "Facundo Romero";

/** Las iniciales salen del nombre de la persona, nunca del nombre de la cuenta ("Cuenta demo" daba CU). */
function inicialesDe(nombreCompleto: string): string {
  const partes = nombreCompleto.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return "··";
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return (partes[0][0] + partes[1][0]).toUpperCase();
}

export default function Account({ onClose }: { onClose: () => void }) {
  const proxy = hasProxy();
  const cuenta = useCuenta();
  const sesionActual = useSesion();
  const [jurado, setJurado] = useState<boolean | null>(null);
  const [cambiando, setCambiando] = useState(false);
  useEffect(() => {
    if (sesionActual?.cuenta !== "mia") return;
    let vivo = true;
    void estadoJurado(sesionActual.token).then((valor) => {
      if (vivo) setJurado(valor);
    });
    return () => {
      vivo = false;
    };
  }, [sesionActual?.cuenta, sesionActual?.token]);
  const { monto, simbolo, estado } = useSaldo(cuenta?.direccion);
  // La reputación de la cuenta va en el encabezado de la hoja: es lo primero que alguien quiere ver.
  useEffect(() => {
    const direccion = cuenta?.direccion;
    if (!direccion) return;
    let vivo = true;
    setRep(null);
    readReputacion(direccion).then((r) => { if (vivo) setRep(r); }).catch(() => { if (vivo) setRep(null); });
    return () => { vivo = false; };
  }, [cuenta?.direccion]);
  const [draft, setDraft] = useState("");
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);
  const [rep, setRep] = useState<Reputacion | null>(null);
  const [foto, setFoto] = useState<string | null>(null);
  const fotoInput = useRef<HTMLInputElement | null>(null);

  // La foto del perfil: la que elija Facu queda guardada en este dispositivo.
  useEffect(() => {
    try { setFoto(window.localStorage.getItem("trato.avatar.v1")); } catch { /* sin storage queda el inicial */ }
  }, []);

  async function elegirFoto(file: File) {
    try {
      const dataUrl = await new Promise<string>((resolver, rechazar) => {
        const lector = new FileReader();
        lector.onload = () => resolver(String(lector.result));
        lector.onerror = () => rechazar(new Error("no se pudo leer"));
        lector.readAsDataURL(file);
      });
      const img = await new Promise<HTMLImageElement>((resolver, rechazar) => {
        const el = new Image();
        el.onload = () => resolver(el);
        el.onerror = () => rechazar(new Error("no se pudo abrir"));
        el.src = dataUrl;
      });
      const lado = 256;
      const canvas = document.createElement("canvas");
      canvas.width = lado;
      canvas.height = lado;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const min = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - min) / 2, (img.height - min) / 2, min, min, 0, 0, lado, lado);
      const chica = canvas.toDataURL("image/jpeg", 0.82);
      try { window.localStorage.setItem("trato.avatar.v1", chica); } catch { /* sin storage dura la sesión */ }
      setFoto(chica);
    } catch {
      /* si la foto no se puede leer, queda la que había */
    }
  }
  const [moneda, setMoneda] = useState("USDC");
  const cotizacion = useCotizacion();
  const [dolarDraft, setDolarDraft] = useState("");
  const [dolarOk, setDolarOk] = useState("");
  useEffect(() => { setDolarDraft(String(Math.round(cotizacion.ars))); }, [cotizacion.ars]);
  const [montado, setMontado] = useState(false);

  // El panel se monta en el body: si queda adentro del header, cualquier z-index o
  // transform de arriba lo agarra de rehén y el fondo no oscurece la barra de abajo.
  useEffect(() => setMontado(true), []);

  // Con el panel abierto, el fondo no scrollea: la pantalla de atrás queda quieta.
  useEffect(() => {
    if (!montado) return;
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function esc(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = previo;
      window.removeEventListener("keydown", esc);
    };
  }, [montado, onClose]);

  useEffect(() => {
    setSaved(Boolean(storedKey()));
    let alive = true;
    readToken()
      .then((info) => {
        if (alive && info.symbol) setMoneda(info.symbol);
      })
      .catch(() => {
        /* si la cadena no responde queda la del despliegue */
      });
    return () => {
      alive = false;
    };
  }, []);

  function salir() {
    saveKey("");
    salirCuenta();
    const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    window.location.href = `${base}/`;
  }

  const saldoTexto =
    estado === "error" ? "sin datos" : monto === null ? "—" : `$${monto.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  if (!montado) return null;

  return createPortal(
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        className="sheet cuenta"
        role="dialog"
        aria-modal="true"
        aria-label="Tu cuenta"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="sheet-grab" onClick={onClose} aria-label="Cerrar" />

        {/* El perfil, arriba de todo: degradé de la marca, avatar, nombre, cuenta y los tres números. */}
        <div className="perfil-top">
          <div className="perfil-grad" />
          <button className="perfil-avatar" onClick={() => fotoInput.current?.click()} aria-label="Cambiar la foto del perfil">
            {foto ? <img src={foto} alt="Foto de perfil" /> : <span>{inicialesDe(PERFIL_COMPLETO)}</span>}
            <span className="perfil-camara" aria-hidden="true">＋</span>
          </button>
          <input ref={fotoInput} type="file" accept="image/*" hidden
            onChange={(e) => { const f = e.target.files?.[0]; if (f) void elegirFoto(f); e.target.value = ""; }} />
        </div>

        <div className="perfil-id">
          <div className="perfil-nombre">{PERFIL_NOMBRE}</div>
          <button className="perfil-dir mono" onClick={() => void navigator.clipboard.writeText(cuenta?.direccion ?? "")}>
            {cuenta ? `${cuenta.nombre} · ${cuenta.direccion.slice(0, 6)}…${cuenta.direccion.slice(-6)}` : "sin cuenta"}
            <Copy size={13} />
          </button>
        </div>

        <div className="perfil-stats">
          <div className="perfil-stat">
            <span className="perfil-ico" aria-hidden="true">▤</span>
            <b>{rep ? rep.entregas : "–"}</b>
            <span className="k">entregas</span>
          </div>
          <div className="perfil-stat">
            <span className="perfil-ico" aria-hidden="true">✓</span>
            <b>{rep ? rep.cerradas : "–"}</b>
            <span className="k">cierres</span>
          </div>
          <div className="perfil-stat">
            <span className="perfil-ico" aria-hidden="true">$</span>
            <b>{rep ? `$${rep.cobrado_usdc}` : "–"}</b>
            <span className="k">cobrado, USDC</span>
          </div>
        </div>

        <div className="sheet-row">
          <span className="sheet-k">Saldo</span>
          <span className="sheet-v row-mark">
            {simbolo === "USDC" ? <UsdcMark size={16} /> : null}
            {saldoTexto}
          </span>
        </div>

        {/* Ajustes: la cotización que usan todas las tarjetas para mostrar pesos. */}
        <div className="ajustes">
          <span className="ajustes-titulo">Ajustes</span>
          <label className="ajustes-campo">
            <span className="sheet-k">Cotización del dólar</span>
            <span className="ajustes-fila">
              <span className="ajustes-signo">$</span>
              <input className="ajustes-input" type="number" inputMode="numeric" min={1} step={1}
                value={dolarDraft} onChange={(e) => { setDolarDraft(e.target.value); setDolarOk(""); }} />
              <span className="ajustes-sufijo">por USDC</span>
            </span>
          </label>
          <div className="ajustes-pie">
            <span className="ajustes-nota">
              {cotizacion.manual ? "La cargaste vos. Todas las tarjetas la usan." : `Automática: $ ${cotizacion.ars.toLocaleString("es-AR")} por USDC.`}
            </span>
            <button className="link" disabled={!Number(dolarDraft) || Number(dolarDraft) === Math.round(cotizacion.ars)}
              onClick={() => {
                guardarCotizacion(Number(dolarDraft));
                setDolarOk("Listo, la uso en todas las tarjetas.");
              }}>Guardar</button>
          </div>
          {dolarOk ? <span className="ajustes-ok" role="status">{dolarOk}</span> : null}
          {cotizacion.manual ? (
            <button className="link ajustes-reset" onClick={() => { guardarCotizacion(null); setDolarOk(""); }}>Volver a la automática</button>
          ) : null}
        </div>

        {sesionActual?.cuenta === "mia" ? (
          <div className="jurado-toggle">
            <span className="jurado-txt">
              <span className="sheet-k">Acceso de jurados</span>
              <span className="jurado-sub">
                {jurado === null ? "…" : jurado ? "Abierto · pueden entrar con su credencial" : "Cerrado · no pueden entrar"}
              </span>
            </span>
            <button
              className={jurado ? "switch on" : "switch"}
              disabled={cambiando || jurado === null}
              aria-pressed={Boolean(jurado)}
              aria-label="Abrir o cerrar el acceso de jurados"
              onClick={async () => {
                if (!sesionActual || jurado === null) return;
                setCambiando(true);
                const nuevo = await cambiarJurado(sesionActual.token, !jurado);
                setCambiando(false);
                if (nuevo !== null) setJurado(nuevo);
              }}
            >
              <i />
            </button>
          </div>
        ) : null}

        <button className="profile-out" onClick={salir}>
          Salir
        </button>

        <button className="tech-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
          <span>Detalles técnicos</span>
          <ChevronLeft
            size={16}
            style={{ transform: open ? "rotate(90deg)" : "rotate(-90deg)", transition: "transform .18s" }}
          />
        </button>

        {open ? (
          <div className="tech">
            <div className="sheet-row">
              <span className="sheet-k">Red</span>
              <span className="sheet-v row-mark">
                <StellarMark size={16} />
                Stellar testnet
              </span>
            </div>

            <div className="sheet-row">
              <span className="sheet-k">Contrato</span>
              <button
                className="sheet-v mono copy-row"
                onClick={() => void navigator.clipboard.writeText(CONTRACT_ID)}
              >
                {CONTRACT_ID.slice(0, 6)}…{CONTRACT_ID.slice(-6)}
                <Copy size={14} />
              </button>
            </div>

            <div className="sheet-row">
              <span className="sheet-k">Contratos</span>
              <span className="sheet-v row-mark">
                <StellarMark size={16} />
                Stellar Smart Contracts
              </span>
            </div>

            <div className="sheet-row">
              <span className="sheet-k">Código</span>
              <a className="sheet-v row-mark link" href={REPO} target="_blank" rel="noopener">
                <GithubMark size={16} />
                rfacuuu/trato
              </a>
            </div>

            <div className="sheet-row">
              <span className="sheet-k">Modelo</span>
              <span className="sheet-v">{proxy || saved ? MODEL : "sin conectar"}</span>
            </div>

            {proxy ? null : (
              <div className="keyline">
                <input
                  type="password"
                  value={draft}
                  placeholder="sk-th-…"
                  onChange={(event) => setDraft(event.target.value)}
                />
                <button
                  className="link-btn"
                  onClick={() => {
                    saveKey(draft);
                    setSaved(Boolean(draft.trim()));
                    setDraft("");
                  }}
                >
                  Guardar
                </button>
              </div>
            )}

            <a className="primary-btn" href={EXPLORER_CONTRACT} target="_blank" rel="noopener">
              <ExternalLink size={18} />
              Ver el contrato
            </a>
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
