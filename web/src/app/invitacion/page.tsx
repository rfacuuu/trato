"use client";

/** Lo que ve la persona invitada: de qué trato se trata, cuánto le toca y dónde pone su dirección. */

import { useEffect, useState } from "react";

import { cargarDireccion, leerInvitacion, type Invitacion } from "@/lib/invites";

export default function Invitacion() {
  const [id, setId] = useState("");
  const [inv, setInv] = useState<Invitacion | null>(null);
  const [estado, setEstado] = useState<"cargando" | "listo" | "error">("cargando");
  const [direccion, setDireccion] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const buscado = new URLSearchParams(window.location.search).get("id") ?? "";
    setId(buscado);
    if (!buscado) {
      setEstado("error");
      return;
    }
    void leerInvitacion(buscado).then((datos) => {
      setInv(datos);
      setEstado(datos ? "listo" : "error");
      if (datos?.direccion) setDireccion(datos.direccion);
    });
  }, []);

  async function enviar() {
    if (!inv || guardando) return;
    if (direccion.trim().length < 10) {
      setError("Pegá tu dirección de Stellar completa: empieza con G y tiene 56 caracteres.");
      return;
    }
    setError(null);
    setGuardando(true);
    try {
      const actualizada = await cargarDireccion(inv.id, direccion);
      setInv(actualizada);
    } catch (problema) {
      setError(problema instanceof Error ? problema.message : "No pude guardar la dirección.");
    } finally {
      setGuardando(false);
    }
  }

  const aprobada = inv?.estado === "aprobada";

  return (
    <main className="app grad-page invite-page">
      <div className="panel invite-panel">
        <h1 className="screen-title">Tu parte del trato</h1>
        {estado === "cargando" ? <p className="screen-sub">Cargando la invitación…</p> : null}
        {estado === "error" ? (
          <p className="screen-sub">Ese link no sirve o la invitación ya no existe. Pedile otro a quien te invitó.</p>
        ) : null}
        {inv ? (
          <>
            <p className="screen-sub">
              {inv.creador ? `${inv.creador} te sumó` : "Te sumaron"} al reparto de {inv.trabajo}.
            </p>
            <div className="invite-card">
              <span className="invite-k">Te toca</span>
              <span className="invite-pct">{inv.persona.pct}%</span>
              <span className="invite-amt">
                {inv.precio ? `${(Number(inv.precio) * inv.persona.pct / 100).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${inv.moneda}` : inv.moneda}
              </span>
              <span className="invite-nombre">{inv.persona.nombre}</span>
            </div>

            {aprobada ? (
              <div className="invite-ok">
                <b>✓ Listo.</b> Tu dirección quedó aprobada: {inv.direccion?.slice(0, 6)}…{inv.direccion?.slice(-6)}
              </div>
            ) : (
              <>
                <label className="field">
                  <span>Tu dirección de Stellar</span>
                  <input
                    value={direccion}
                    onChange={(event) => setDireccion(event.target.value)}
                    placeholder="G…"
                    autoCapitalize="characters"
                    autoCorrect="off"
                    spellCheck={false}
                  />
                </label>
                {error ? <p className="login-error">{error}</p> : null}
                <button className="primary-btn" disabled={guardando} onClick={() => void enviar()}>
                  {guardando ? "Guardando…" : inv.estado === "cargada" ? "Corregir mi dirección" : "Enviar mi dirección"}
                </button>
                <p className="invite-pie">
                  {inv.estado === "cargada"
                    ? "Ya la cargaste. Podés corregirla hasta que la aprueben."
                    : "El monto y el porcentaje los define quien te invitó: acá solo va tu dirección."}
                </p>
              </>
            )}
          </>
        ) : null}
      </div>
    </main>
  );
}
