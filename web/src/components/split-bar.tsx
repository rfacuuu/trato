"use client";

/** La barra del reparto: el ancho de cada bloque es su porcentaje, y las líneas se arrastran. */

import { useEffect, useRef, useState } from "react";

const VIOLETA = [0x63, 0x4e, 0xc1];
const ROSA = [0xc1, 0x40, 0x7f];

/** Rampa de violeta a rosa: con dos personas hay violeta y rosa, con cuatro, cuatro pasos parejos. */
export function rampa(cantidad: number): string[] {
  if (cantidad <= 1) return ["#634ec1"];
  return Array.from({ length: cantidad }, (_, indice) => {
    const paso = indice / (cantidad - 1);
    const canales = VIOLETA.map((valor, canal) =>
      Math.round(valor + (ROSA[canal] - valor) * paso)
        .toString(16)
        .padStart(2, "0"),
    );
    return `#${canales.join("")}`;
  });
}

export type Bloque = { nombre: string; pct: number; fijo?: boolean };

export default function SplitBar({
  partes,
  onRepartir,
  fina = false,
}: {
  partes: Bloque[];
  onRepartir: (indice: number, a: number, b: number) => void;
  fina?: boolean;
}) {
  const barra = useRef<HTMLDivElement>(null);
  const [ancho, setAncho] = useState(0);
  const [arrastre, setArrastre] = useState<{ indice: number; x: number; a: number; b: number } | null>(null);

  useEffect(() => {
    const el = barra.current;
    if (!el) return;
    const medir = () => setAncho(el.getBoundingClientRect().width || 0);
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    if (!arrastre) return;
    const { indice, x, a, b } = arrastre;
    const tope = a + b;
    function mover(evento: PointerEvent) {
      if (!ancho) return;
      const delta = ((evento.clientX - x) / ancho) * 100;
      const nuevoA = Math.min(tope - 1, Math.max(1, Math.round(a + delta)));
      onRepartir(indice, nuevoA, tope - nuevoA);
    }
    function soltar() {
      setArrastre(null);
    }
    window.addEventListener("pointermove", mover);
    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);
    return () => {
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerup", soltar);
      window.removeEventListener("pointercancel", soltar);
    };
  }, [arrastre, ancho, onRepartir]);

  const colores = rampa(partes.length);

  const suma = partes.reduce((total, parte) => total + (Number.isFinite(parte.pct) ? parte.pct : 0), 0);
  const escala = suma > 100 ? 100 / suma : 1;
  const falta = Math.max(0, 100 - suma);

  const bloques = partes.map((parte, indice) => {
    const pct = Math.max(0, parte.pct) * escala;
    return { parte, indice, pct };
  });

  let corrido = 0;
  const posiciones = bloques.map((bloque) => {
    const desde = corrido;
    corrido += bloque.pct;
    return { ...bloque, desde };
  });

  return (
    <div className={`split${fina ? " fina" : ""}${arrastre ? " arrastrando" : ""}`} ref={barra}>
      {posiciones.map(({ parte, indice, pct, desde }) => {
        const anchoPx = (pct / 100) * ancho;
        return (
          <div
            key={indice}
            className="split-bloque"
            style={{
              left: `${desde}%`,
              width: fina ? `calc(${pct}% - 3px)` : `${pct}%`,
              background: colores[indice % colores.length],
              minWidth: pct > 0 ? 4 : 0,
            }}
          >
            {!fina && anchoPx > 64 ? (
              <span className="split-nombre">{parte.nombre || `Persona ${indice + 1}`}</span>
            ) : null}
            {!fina && anchoPx > 26 ? <span className="split-pct">{Math.round(parte.pct)}%</span> : null}
          </div>
        );
      })}

      {falta > 0 ? (
        <div className="split-falta" style={{ left: `${corrido}%`, width: `${falta}%` }}>
          {ancho * (falta / 100) > 46 ? <span>Falta {Math.round(falta)}%</span> : null}
        </div>
      ) : null}

      {posiciones.map(({ parte, indice, pct, desde }) => {
        const siguiente = partes[indice + 1];
        if (!siguiente || parte.fijo || siguiente.fijo) return null;
        const frontera = desde + pct;
        const tope = parte.pct + siguiente.pct;
        return (
          <button
            key={`asa-${indice}`}
            className="split-asa"
            style={{ left: `${frontera}%` }}
            aria-label={`Repartir entre ${parte.nombre || `persona ${indice + 1}`} y ${siguiente.nombre || `persona ${indice + 2}`}`}
            aria-valuemin={1}
            aria-valuemax={Math.max(1, tope - 1)}
            aria-valuenow={Math.round(parte.pct)}
            role="separator"
            onPointerDown={(evento) => {
              evento.preventDefault();
              setArrastre({ indice, x: evento.clientX, a: parte.pct, b: siguiente.pct });
            }}
          />
        );
      })}
    </div>
  );
}
