"use client";

/**
 * La primera pantalla después de entrar: con qué sombrero vas a usar Trato. No crea permisos ni
 * cuentas, solo elige el vocabulario y el orden de Proyectos. Se puede cambiar cuando quieras.
 */

import { useState } from "react";

import Portal from "@/components/portal";
import { guardarRol, type Rol } from "@/lib/roles";

const OPCIONES: { rol: Rol; titulo: string; detalle: string }[] = [
  { rol: "cliente", titulo: "Soy cliente", detalle: "Tengo que pagar una entrega y ver la constancia." },
  { rol: "equipo", titulo: "Soy del equipo", detalle: "Armo la entrega, reparto el pago y cobro mi parte." },
];

export default function Onboarding({ onDone, actual }: { onDone: () => void; actual?: Rol | null }) {
  const [error, setError] = useState("");
  function elegir(rol: Rol) {
    try {
      guardarRol(rol);
      onDone();
    } catch {
      setError("El navegador no dejó guardar la elección.");
    }
  }
  return (
    <Portal>
    <div className="sheet-backdrop login-velo">
      <div className="sheet login" role="dialog" aria-modal="true" aria-label="Cómo vas a usar Trato">
        <div className="sheet-grab" />
        <div className="login-head">
          <div>
            <div className="profile-name">¿Cómo vas a usar Trato?</div>
            <div className="profile-sub">Elegí una y la app habla en tu idioma. Se cambia después.</div>
          </div>
        </div>
        <div className="rol-pick">
          {OPCIONES.map((opcion) => (
            <button
              key={opcion.rol}
              type="button"
              className={`rol-card${actual === opcion.rol ? " on" : ""}`}
              onClick={() => elegir(opcion.rol)}
            >
              <span className={`rol-dot ${opcion.rol}`} aria-hidden="true" />
              <span>
                <b>{opcion.titulo}</b>
                <span className="rol-sub">{opcion.detalle}</span>
              </span>
            </button>
          ))}
        </div>
        {error && <p className="login-error">{error}</p>}
        <button type="button" className="rol-skip" onClick={onDone}>
          Ahora no
        </button>
        <p className="login-pie">No cambia permisos: la cuenta y el worker deciden quién firma qué.</p>
      </div>
    </div>
    </Portal>
  );
}
