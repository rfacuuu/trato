"use client";

/**
 * La puerta de entrada: dos cuentas de testnet ya fondeadas, sin wallet ni códigos.
 * Se elige una, queda guardada en el navegador y la app lee esa cuenta de la cadena.
 */

import { CUENTAS, elegirCuenta, type Cuenta } from "@/lib/accounts";
import { StellarMark } from "@/components/marks";

export default function Login({ onPick }: { onPick: (cuenta: Cuenta) => void }) {
  return (
    <div className="sheet-backdrop login-velo">
      <div className="sheet login" role="dialog" aria-modal="true" aria-label="Entrar a Trato">
        <div className="sheet-grab" />
        <div className="login-head">
          <span className="login-mark">
            <StellarMark size={20} />
          </span>
          <div>
            <div className="profile-name">Entrá a Trato</div>
            <div className="profile-sub">Dos cuentas de Stellar testnet, ya fondeadas</div>
          </div>
        </div>
        {CUENTAS.map((cuenta) => (
          <button
            key={cuenta.id}
            className="login-cuenta"
            onClick={() => {
              elegirCuenta(cuenta.id);
              onPick(cuenta);
            }}
          >
            <span className="login-nombre">{cuenta.nombre}</span>
            <span className="login-detalle">{cuenta.detalle}</span>
            <span className="login-dir mono">{cuenta.direccion.slice(0, 6)}…{cuenta.direccion.slice(-6)}</span>
          </button>
        ))}
        <p className="login-pie">Nada de esto toca mainnet: es plata de prueba.</p>
      </div>
    </div>
  );
}
