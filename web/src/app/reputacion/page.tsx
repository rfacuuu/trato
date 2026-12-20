"use client";

/**
 * La constancia pública de una cuenta: lo que un cliente puede leer antes de pagarle a alguien.
 * Sale de la cadena (list_by + get_delivery), no de un índice nuestro, así que la misma consulta
 * la puede repetir cualquiera con la dirección y sin entrar a Trato.
 */

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";

import { Tabbar, Topbar } from "@/components/chrome";
import { aNumero, pesos, useDolar } from "@/lib/rates";
import { readReputacion, type Reputacion } from "@/lib/trato";
import { useCuenta } from "@/lib/accounts";
import "../proyectos/proyectos.css";

const corta = (a: string) => `${a.slice(0, 6)}…${a.slice(-5)}`;

export default function ReputacionPage() {
  const propia = useCuenta();
  const [cuenta, setCuenta] = useState("");
  const [buscada, setBuscada] = useState("");
  const [rep, setRep] = useState<Reputacion | null>(null);
  const [error, setError] = useState("");
  const [leyendo, setLeyendo] = useState(false);
  // La dirección propia va cargada: antes el campo quedaba vacío y el placeholder "G…" se leía como un corte.
  useEffect(() => {
    if (propia?.direccion) setCuenta((valor) => valor || propia.direccion);
  }, [propia?.direccion]);
  const { dolar } = useDolar();

  useEffect(() => {
    const valor = new URLSearchParams(location.search).get("cuenta") ?? "";
    if (valor) {
      setCuenta(valor);
      void buscar(valor);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function buscar(direccion: string) {
    const limpia = direccion.trim().toUpperCase();
    if (!/^G[A-Z2-7]{55}$/.test(limpia)) {
      setError("Eso no parece una dirección de cuenta: empieza con G y tiene 56 caracteres.");
      setRep(null);
      return;
    }
    setError("");
    setLeyendo(true);
    setBuscada(limpia);
    try {
      setRep(await readReputacion(limpia));
    } catch {
      setError("No pude leer esa cuenta. Probá de nuevo.");
      setRep(null);
    } finally {
      setLeyendo(false);
    }
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    void buscar(cuenta);
  }

  return (
    <div className="app grad-page project-container">
      <Topbar />
      <main className="main">
        <div className="proy">
          <div className="main project-live">
            <header>
              
              <h1 className="screen-title">Reputación</h1>
              <p className="screen-sub">Lo que dejó una cuenta en el contrato: entregas, cierres y plata cobrada.</p>
            </header>
            <form className="pcard project-find" onSubmit={enviar}>
              <label className="field">
                <span>Dirección de cuenta</span>
                <input
                  className="mono"
                  value={cuenta}
                  onChange={(e) => setCuenta(e.target.value)}
                  placeholder="Pegá la dirección de la cuenta"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                />
              </label>
              <button type="submit" className="link" disabled={leyendo}>
                {leyendo ? "Leyendo…" : "Ver"}
              </button>
            </form>
            {error && <p className="login-error" role="alert">{error}</p>}
            {rep && (
              <article className="pcard" aria-label="Reputación en la cadena">
                <div className="head">
                  <div className="txt">
                    <h2 className="nm">{corta(rep.address)}</h2>
                    <div className="who">{rep.desde ? `En Trato desde ${rep.desde}` : "Sin entregas todavía"}</div>
                  </div>
                  <span className={`chip${rep.cerradas > 0 ? " ok" : ""}`}>{rep.cerradas > 0 ? "Con historial" : "Nueva"}</span>
                </div>
                <div className="rep-grid">
                  <div className="rep-cell">
                    <div className="n">{rep.cerradas}</div>
                    <div className="k">entregas cerradas</div>
                  </div>
                  <div className="rep-cell">
                    <div className="n">{rep.depositadas}</div>
                    <div className="k">con depósito</div>
                  </div>
                  <div className="rep-cell">
                    <div className="n">{rep.clientes}</div>
                    <div className="k">clientes distintos</div>
                  </div>
                </div>
                <div className="fig">
                  <span className="big">${rep.cobrado_usdc}</span>
                  <span className="of">cobrados en total</span>
                </div>
                {dolar && aNumero(rep.cobrado_usdc) > 0 && <div className="ars">≈ $ {pesos(aNumero(rep.cobrado_usdc), dolar.ars)} ARS</div>}
                {rep.cerradas_lista.length > 0 && (
                  <ul className="project-split-list">
                    {rep.cerradas_lista.map((d) => (
                      <li key={d.id}>
                        <span>{d.nombre}</span>
                        <span className="mono">{d.fecha ?? `#${d.id}`}</span>
                        <strong>${d.monto}</strong>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="of">
                  Leído de la cadena: {rep.leidas} {rep.leidas === 1 ? "entrega" : "entregas"}
                  {rep.fallidas ? ` · ${rep.fallidas} no se pudieron leer` : ""}. Cualquiera puede repetir esta consulta con la
                  misma dirección.
                </p>
                <a
                  className="link"
                  href={`https://stellar.expert/explorer/testnet/account/${rep.address}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver la cuenta en el explorador
                </a>
              </article>
            )}
            <Link href="/proyectos" className="link">
              ‹ Volver a Proyectos
            </Link>
          </div>
        </div>
      </main>
      <Tabbar active="proyectos" />
    </div>
  );
}
