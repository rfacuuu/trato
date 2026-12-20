"use client";

/**
 * El saldo del Inicio: lo que hay de verdad en la cuenta elegida, leído del token del contrato
 * en Stellar testnet. Nada de números fijos: si la cadena no responde, se dice.
 */

import { useCuenta } from "@/lib/accounts";
import { useSaldo } from "@/lib/use-saldo";
import { useCountUp } from "@/lib/use-count-up";

const fmt = (n: number) =>
  n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function corta(direccion: string) {
  return direccion.slice(0, 5) + "…" + direccion.slice(-4);
}

export default function Saldo({ hero = false }: { hero?: boolean }) {
  const cuenta = useCuenta();
  const { monto, estado } = useSaldo(cuenta?.direccion);
  const animado = useCountUp(monto ?? 0);

  const cargando = estado !== "error" && monto === null;
  const valor = estado === "error" ? "sin datos" : fmt(animado);

  return (
    <section className={hero ? "saldo hero-saldo" : "saldo"}>
      <div className="saldo-top">
        <span className="saldo-label">Saldo en la cuenta</span>
        <span className="saldo-total">
          {cargando ? <span className="sk sk-saldo" aria-label="Leyendo el saldo" /> : `$${valor}`}
        </span>
      </div>
      <div className="saldo-legend">
        <span>
          <i className="dot on" />
          <span className="saldo-cuenta">
            {cuenta ? `${cuenta.nombre} · ${corta(cuenta.direccion)}` : "sin cuenta"}
          </span>
        </span>
        <span className="saldo-red">Stellar testnet</span>
      </div>
    </section>
  );
}
