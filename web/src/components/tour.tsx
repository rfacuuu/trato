"use client";

/**
 * El tour para el jurado: cuatro pasos con el resto de la pantalla oscurecido y el elemento que
 * importa iluminado. Se abre una sola vez, en el primer login, y se puede volver a abrir desde
 * Ayuda. Si el elemento de un paso no está en pantalla (porque esa entrega está en otro estado),
 * el paso se muestra centrado: el tour explica, no depende de que exista el botón.
 */

import { useCallback, useEffect, useLayoutEffect, useState } from "react";

import Portal from "@/components/portal";

export type PasoTour = { selector: string; titulo: string; texto: string };

const CLAVE = "trato.tour.v1";

export function tourVisto(): boolean {
  try {
    return localStorage.getItem(CLAVE) === "1";
  } catch {
    return true;
  }
}

export function marcarTourVisto() {
  try {
    localStorage.setItem(CLAVE, "1");
  } catch {
    /* sin storage se vuelve a mostrar la próxima vez */
  }
}

export function olvidarTour() {
  try {
    localStorage.removeItem(CLAVE);
  } catch {
    /* idem */
  }
}

export default function Tour({ pasos, onDone }: { pasos: PasoTour[]; onDone: () => void }) {
  const [paso, setPaso] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const actual = pasos[paso];

  const medir = useCallback(() => {
    if (!actual) return;
    const el = document.querySelector(actual.selector);
    setRect(el ? el.getBoundingClientRect() : null);
  }, [actual]);

  useLayoutEffect(() => {
    if (!actual) return;
    const el = document.querySelector(actual.selector);
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
    medir();
    const id = window.setInterval(medir, 250);
    window.addEventListener("resize", medir);
    window.addEventListener("scroll", medir, true);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("resize", medir);
      window.removeEventListener("scroll", medir, true);
    };
  }, [actual, medir]);

  useEffect(() => {
    function tecla(e: KeyboardEvent) {
      if (e.key === "Escape") {
        marcarTourVisto();
        onDone();
      }
    }
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [onDone]);

  if (!actual) return null;

  function cerrar() {
    marcarTourVisto();
    onDone();
  }
  function siguiente() {
    if (paso + 1 >= pasos.length) cerrar();
    else setPaso(paso + 1);
  }

  // El globo va debajo del elemento; si no entra, arriba. Sin esto, en los pasos de abajo el
  // globo se salía de la pantalla y tapaba justo lo que estaba señalando.
  const ancho = 340;
  const margen = 14;
  const altoGlobo = 250;
  const abajo = rect ? rect.bottom + margen : 0;
  const arriba = rect ? rect.top - margen - altoGlobo : 0;
  const top = rect
    ? abajo + altoGlobo <= window.innerHeight - 12
      ? abajo
      : Math.max(12, arriba)
    : 0;
  const estiloGlobo: React.CSSProperties = rect
    ? { top, left: Math.max(12, Math.min(rect.left, window.innerWidth - ancho - 12)), width: ancho }
    : { top: "50%", left: "50%", width: ancho, transform: "translate(-50%, -50%)" };

  return (
    <Portal>
      <div
        className="tour"
        role="dialog"
        aria-modal="true"
        aria-label={`Paso ${paso + 1} de ${pasos.length}`}
        onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}
      >
        {rect ? (
          <div
            className="tour-foco"
            style={{
              top: rect.top - 6,
              left: rect.left - 6,
              width: rect.width + 12,
              height: rect.height + 12,
              borderRadius: 22,
            }}
          />
        ) : (
          <div className="tour-velo" onClick={cerrar} />
        )}
        <div className="tour-globo" style={estiloGlobo}>
          <span className="tour-paso">
            Paso {paso + 1} de {pasos.length}
          </span>
          <h2 className="tour-titulo">{actual.titulo}</h2>
          <p className="tour-texto">{actual.texto}</p>
          <div className="tour-acciones">
            <button type="button" className="tour-saltear" onClick={cerrar}>
              Saltear
            </button>
            <button type="button" className="tour-siguiente" onClick={siguiente}>
              {paso + 1 >= pasos.length ? "Listo" : "Siguiente"}
            </button>
          </div>
        </div>
      </div>
    </Portal>
  );
}
