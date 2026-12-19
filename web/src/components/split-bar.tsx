"use client";

/** La barra del reparto: el ancho de cada bloque es su porcentaje, y las líneas se arrastran. */

import { useEffect, useRef, useState } from "react";

/** Los cuatro tonos de la rampa: un solo violeta, del más oscuro al más claro. */
const TONOS = ["#634ec5", "#7b63db", "#9279de", "#ab93eb"].map((hex) => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
]);

/** El violeta oscuro para el texto sobre los bloques claros. */
export const VIOLETA_OSCURO = "#241653";

function aHex(canales: number[]): string {
  return `#${canales.map((valor) => Math.round(valor).toString(16).padStart(2, "0")).join("")}`;
}

/**
 * Rampa de un solo violeta: con dos personas, el primero y el último tono; con cuatro, los cuatro.
 * Con cualquier otra cantidad se interpola parejo por el camino que une los cuatro.
 */
export function rampa(cantidad: number): string[] {
  if (cantidad <= 1) return [aHex(TONOS[0])];
  return Array.from({ length: cantidad }, (_, indice) => {
    const x = (indice / (cantidad - 1)) * (TONOS.length - 1);
    const desde = Math.min(TONOS.length - 2, Math.floor(x));
    const paso = x - desde;
    const a = TONOS[desde];
    const b = TONOS[desde + 1];
    return aHex(a.map((valor, canal) => valor + (b[canal] - valor) * paso));
  });
}

/** Blanco sobre los tonos oscuros, violeta oscuro sobre los claros: que se lea en los cuatro. */
export function textoSobre(color: string): string {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16) / 255);
  const lineal = (valor: number) => (valor <= 0.03928 ? valor / 12.92 : ((valor + 0.055) / 1.055) ** 2.4);
  const luz = 0.2126 * lineal(r) + 0.7152 * lineal(g) + 0.0722 * lineal(b);
  return luz > 0.21 ? VIOLETA_OSCURO : "#fff";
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
        const tono = colores[indice % colores.length];
        const texto = textoSobre(tono);
        return (
          <div
            key={indice}
            className="split-bloque"
            style={{
              left: `${desde}%`,
              width: fina ? `calc(${pct}% - 3px)` : `${pct}%`,
              background: tono,
              color: texto,
              minWidth: pct > 0 ? 4 : 0,
            }}
          >
            {!fina && anchoPx > 64 ? (
              <span className="split-nombre">{parte.nombre || `Persona ${indice + 1}`}</span>
            ) : null}
            {!fina && anchoPx > 26 ? (
              <span className="split-pct" style={texto === "#fff" ? undefined : { opacity: 1 }}>
                {Math.round(parte.pct)}%
              </span>
            ) : null}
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
