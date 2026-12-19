"use client";

/**
 * Cuenta hasta el número en vez de aparecer de golpe (CountUp de React Bits, sin la librería).
 * Respeta prefers-reduced-motion: si el sistema pide menos movimiento, muestra el valor final.
 */

import { useEffect, useState } from "react";

export function useCountUp(target: number, ms = 900) {
  const [valor, setValor] = useState(target);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValor(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const paso = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      const suave = 1 - Math.pow(1 - p, 3);
      setValor(target * suave);
      if (p < 1) raf = requestAnimationFrame(paso);
    };
    setValor(0);
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);

  return valor;
}
