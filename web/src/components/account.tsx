"use client";

/**
 * Lo que abre la foto de perfil: quién sos y con qué cuenta. Lo técnico (red, contrato, código,
 * modelo) vive abajo, colapsado, porque no es lo primero que alguien quiere ver.
 */

import { Card, ChevronLeft, Copy, ExternalLink } from "@wonder-design/icons-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { GithubMark, StellarMark, UsdcMark } from "@/components/marks";
import { CUENTAS, claveDeDueno, elegirCuenta, guardarClaveDeDueno, salir as salirCuenta, useCuenta } from "@/lib/accounts";
import { useSaldo } from "@/lib/use-saldo";
import { hasProxy, MODEL, saveKey, storedKey } from "@/lib/demo";
import { CONTRACT_ID, EXPLORER_CONTRACT, readToken } from "@/lib/trato";

const REPO = "https://github.com/rfacuuu/trato";

export default function Account({ onClose }: { onClose: () => void }) {
  const proxy = hasProxy();
  const cuenta = useCuenta();
  const { monto, simbolo, estado } = useSaldo(cuenta?.direccion);
  const [clave, setClave] = useState("");
  const [tieneClave, setTieneClave] = useState(false);
  useEffect(() => setTieneClave(Boolean(claveDeDueno())), [cuenta?.id]);
  const [draft, setDraft] = useState("");
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);
  const [moneda, setMoneda] = useState("USDC");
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
    estado === "error" ? "sin datos" : monto === null ? "—" : `${monto.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${simbolo}`;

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

        <div className="sheet-row">
          <span className="sheet-k">Red</span>
          <span className="sheet-v row-mark">
            <StellarMark size={16} />
            Stellar testnet
          </span>
        </div>

        {cuenta?.id === "mia" ? (
          <div className="clave-dueno">
            <span className="sheet-k">Clave de Mi cuenta</span>
            <div className="keyline">
              <input
                type="password"
                value={clave}
                placeholder={tieneClave ? "guardada en este navegador" : "pegala acá una vez"}
                onChange={(event) => setClave(event.target.value)}
              />
              <button
                className="link-btn"
                onClick={() => {
                  guardarClaveDeDueno(clave);
                  setTieneClave(Boolean(clave.trim()));
                  setClave("");
                }}
              >
                Guardar
              </button>
            </div>
          </div>
        ) : null}

        <div className="cuenta-cambiar">
          {CUENTAS.map((opcion) => (
            <button
              key={opcion.id}
              className={opcion.id === cuenta?.id ? "cuenta-op on" : "cuenta-op"}
              onClick={() => {
                elegirCuenta(opcion.id);
                onClose();
              }}
            >
              {opcion.nombre}
            </button>
          ))}
        </div>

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
