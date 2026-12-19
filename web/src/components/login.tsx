"use client";

/**
 * La puerta de entrada: usuario y clave, sin registro ni recuperación. Los valida el worker y
 * devuelve un token de sesión; acá solo se guarda. Se dibuja recién cuando React está montado,
 * así que si el botón se ve, el toque responde.
 */

import { useState } from "react";

import Portal from "@/components/portal";
import { entrarDemo, guardarSesion, type Sesion } from "@/lib/accounts";
import { StellarMark } from "@/components/marks";

const PROXY = process.env.NEXT_PUBLIC_GATEWAY_PROXY ?? "";

export default function Login({ onPick }: { onPick: (sesion: Sesion) => void }) {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [demo, setDemo] = useState(false);

  async function entrar() {
    if (enviando) return;
    setError(null);
    setEnviando(true);
    try {
      const respuesta = await fetch(`${PROXY.replace(/\/+$/, "")}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, clave }),
      });
      const cuerpo = (await respuesta.json().catch(() => ({}))) as Partial<Sesion> & { error?: { message?: string } };
      if (!respuesta.ok || !cuerpo.token || !cuerpo.cuenta) {
        setError(
          respuesta.status === 401
            ? "Usuario o clave incorrectos."
            : respuesta.status === 429
              ? "Muchos intentos seguidos. Esperá un minuto."
              : "No pude entrar. Probá de nuevo.",
        );
        return;
      }
      const sesion: Sesion = { token: cuerpo.token, cuenta: cuerpo.cuenta, nombre: cuerpo.nombre ?? "" };
      guardarSesion(sesion);
      onPick(sesion);
    } catch {
      setError("No pude hablar con el servidor. Probá de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  async function entrarDeDemo() {
    if (demo) return;
    setError(null);
    setDemo(true);
    try {
      const sesion = await entrarDemo();
      if (!sesion) {
        setError("No pude abrir la demo. Probá de nuevo.");
        return;
      }
      onPick(sesion);
    } finally {
      setDemo(false);
    }
  }

  return (
    <Portal>
    <div className="sheet-backdrop login-velo">
      <div className="sheet login" role="dialog" aria-modal="true" aria-label="Entrar a Trato">
        <div className="sheet-grab" />
        <div className="login-head">
          <span className="login-mark">
            <StellarMark size={20} />
          </span>
          <div>
            <div className="profile-name">Entrá a Trato</div>
            <div className="profile-sub">Con el usuario y la clave que te pasaron</div>
          </div>
        </div>

        <label className="field">
          <span>Usuario</span>
          <input
            value={usuario}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            onChange={(event) => setUsuario(event.target.value)}
          />
        </label>

        <label className="field">
          <span>Clave</span>
          <input
            type="password"
            value={clave}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            onChange={(event) => setClave(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") void entrar();
            }}
          />
        </label>

        {error ? <p className="login-error">{error}</p> : null}

        <button className="primary-btn" disabled={enviando || !usuario.trim() || !clave} onClick={() => void entrar()}>
          {enviando ? "Entrando…" : "Entrar"}
        </button>
        <button className="demo-btn" type="button" disabled={demo} onClick={() => void entrarDeDemo()}>
          {demo ? "Abriendo la demo…" : "Probar la demo"}
        </button>
        <p className="login-pie">La demo entra sin usuario ni clave, a una cuenta de prueba en Stellar testnet.</p>
      </div>
    </div>
    </Portal>
  );
}
