"use client";

/**
 * Saldo a cobrar del Inicio. Sale de los mismos proyectos de la lista, sin números inventados:
 * de cada proyecto se toma la parte del usuario en el reparto y se separa lo que ya está
 * cobrado por el cliente (violeta, cobrable) de lo que todavía está en camino (lavado).
 *
 * Identidad Coyuyo: total $1.200,00, parte 40% = $480,00. El proyecto lleva cobrado $480,00
 * (una entrega de tres), así que de su parte hay $192,00 cobrados y $288,00 pendientes.
 * Landing SaltaDev y Marca Cardones no tienen reparto en el diseño, por eso quedan afuera.
 */

const PROYECTOS = [
  { nombre: "Identidad Coyuyo", total: 1200, parte: 0.4, cobrado: 480 },
];

import { useCountUp } from "@/lib/use-count-up";

const fmt = (n: number) =>
  "$" + n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function Saldo({ hero = false }: { hero?: boolean }) {
  const parte = PROYECTOS.reduce((acc, p) => acc + p.total * p.parte, 0);
  const cobrable = PROYECTOS.reduce((acc, p) => acc + p.cobrado * p.parte, 0);
  const enCamino = parte - cobrable;
  const pct = parte > 0 ? Math.round((cobrable / parte) * 100) : 0;
  // El número cuenta hasta el saldo en vez de aparecer de golpe. Los tres salen del mismo easing.
  const parteAnim = useCountUp(parte);
  const cobrableAnim = useCountUp(cobrable);
  const enCaminoAnim = useCountUp(enCamino);

  return (
    <section className={hero ? "saldo hero-saldo" : "saldo"}>
      <div className="saldo-top">
        <span className="saldo-label">A cobrar</span>
        <span className="saldo-total">{fmt(parteAnim)}</span>
      </div>
      <div className="saldo-bar">
        <i className="on" style={{ width: `${pct}%` }} />
      </div>
      <div className="saldo-legend">
        <span>
          <i className="dot on" />
          Cobrable <b>{fmt(cobrableAnim)}</b>
        </span>
        <span>
          <i className="dot off" />
          En camino <b>{fmt(enCaminoAnim)}</b>
        </span>
      </div>
    </section>
  );
}
