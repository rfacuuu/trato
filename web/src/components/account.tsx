"use client";

/**
 * Lo que abre la foto de perfil: quién sos y con qué cuenta. Lo técnico (red, contrato, código,
 * modelo) vive abajo, colapsado, porque no es lo primero que alguien quiere ver.
 */

import { Card, ChevronLeft, Copy, ExternalLink } from "@wonder-design/icons-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { GithubMark, StellarMark, UsdcMark } from "@/components/marks";
import { cambiarJurado, estadoJurado, salir as salirCuenta, useCuenta, useSesion } from "@/lib/accounts";
import { useSaldo } from "@/lib/use-saldo";
import { hasProxy, MODEL, saveKey, storedKey } from "@/lib/demo";
import { CONTRACT_ID, EXPLORER_CONTRACT, readToken } from "@/lib/trato";
import { guardarCotizacion, useCotizacion } from "@/lib/rates";

const REPO = "https://github.com/rfacuuu/trato";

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
  const [draft, setDraft] = useState("");
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);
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
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Tu cuenta"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="sheet-grab" onClick={onClose} aria-label="Cerrar" />

        <div className="profile-head">
          <span className="profile-av">FR</span>
          <div className="profile-id">
            <div className="profile-name">Facundo</div>
            <div className="profile-sub">Tu cuenta</div>
          </div>
        </div>

        <div className="sheet-row">
          <span className="sheet-k">Cuenta</span>
          <span className="sheet-v row-mark">
            <StellarMark size={16} />
            {cuenta ? cuenta.nombre : "sin cuenta"}
          </span>
        </div>

        <div className="sheet-row">
          <span className="sheet-k">Dirección</span>
          <button
            className="sheet-v mono copy-row"
            onClick={() => void navigator.clipboard.writeText(cuenta?.direccion ?? "")}
          >
            {cuenta ? `${cuenta.direccion.slice(0, 6)}…${cuenta.direccion.slice(-6)}` : "—"}
            <Copy size={14} />
          </button>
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
