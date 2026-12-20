"use client";

/**
 * El precio en pesos, al lado del precio en el token.
 *
 * La app es estática, así que la cotización la sirve el worker (`/rates`, cacheada diez minutos
 * contra dolarapi.com). Si el worker no contesta, se usa la última que quedó en esta pestaña y se
 * dice que es vieja: el número en token siempre está, el de pesos es una referencia.
 */

import { useEffect, useState } from "react";

export type Dolar = { ars: number; fuente: string; at: number; vieja: boolean };

const PROXY = process.env.NEXT_PUBLIC_GATEWAY_PROXY ?? "";
const CLAVE = "trato.dolar.v1";
const TTL = 10 * 60 * 1000;

function leerCache(): Dolar | null {
  if (typeof window === "undefined") return null;
  try {
    const crudo = window.sessionStorage.getItem(CLAVE);
    if (!crudo) return null;
    const datos = JSON.parse(crudo) as Dolar;
    return Number.isFinite(datos?.ars) && datos.ars > 0 ? datos : null;
  } catch {
    return null;
  }
}

function guardarCache(dolar: Dolar) {
  try {
    window.sessionStorage.setItem(CLAVE, JSON.stringify(dolar));
  } catch {
    /* sin storage la cotización se vuelve a pedir: no rompe nada */
  }
}

export function useDolar(): { dolar: Dolar | null; estado: "cargando" | "listo" | "sin dato" } {
  const [dolar, setDolar] = useState<Dolar | null>(null);
  const [estado, setEstado] = useState<"cargando" | "listo" | "sin dato">("cargando");

  useEffect(() => {
    const cache = leerCache();
    if (cache) {
      setDolar(cache);
      setEstado("listo");
      if (Date.now() - cache.at < TTL) return;
    }
    let vivo = true;
    (async () => {
      try {
        const r = await fetch(`${PROXY.replace(/\/+$/, "")}/rates`, { signal: AbortSignal.timeout(7000) });
        if (!r.ok) throw new Error(String(r.status));
        const datos = (await r.json()) as { ars?: number; fuente?: string; vieja?: boolean };
        if (!Number.isFinite(datos.ars) || Number(datos.ars) <= 0) throw new Error("sin cotización");
        const fresco: Dolar = { ars: Number(datos.ars), fuente: datos.fuente ?? "dólar blue", at: Date.now(), vieja: Boolean(datos.vieja) };
        guardarCache(fresco);
        if (vivo) {
          setDolar(fresco);
          setEstado("listo");
        }
      } catch {
        if (vivo && !cache) setEstado("sin dato");
      }
    })();
    return () => {
      vivo = false;
    };
  }, []);

  return { dolar, estado };
}

/** "0,01" o "0.01" a número. El precio de la app usa coma decimal. */
export function aNumero(texto: string): number {
  const limpio = String(texto).trim().replace(/\./g, "").replace(",", ".");
  const n = Number(limpio);
  return Number.isFinite(n) ? n : 0;
}

/** Pesos con separador de miles. Los montos chicos muestran centavos. */
export function pesos(monto: number, ars: number): string {
  const valor = monto * ars;
  return valor.toLocaleString("es-AR", {
    minimumFractionDigits: valor >= 1000 ? 0 : 2,
    maximumFractionDigits: valor >= 1000 ? 0 : 2,
  });
}

/** La cotización que carga Facu en Ajustes. Manda sobre la automática y la usan todas las tarjetas. */
const CLAVE_COTIZACION = "trato.cotizacion.v1";
export const COTIZACION_REFERENCIA = 1000;
const EVENTO = "trato:cotizacion";

export function leerCotizacion(): number | null {
  if (typeof window === "undefined") return null;
  try {
    const valor = Number(window.localStorage.getItem(CLAVE_COTIZACION));
    return Number.isFinite(valor) && valor > 0 ? valor : null;
  } catch {
    return null;
  }
}

export function guardarCotizacion(ars: number | null) {
  if (typeof window === "undefined") return;
  try {
    if (ars && ars > 0) window.localStorage.setItem(CLAVE_COTIZACION, String(Math.round(ars)));
    else window.localStorage.removeItem(CLAVE_COTIZACION);
    window.dispatchEvent(new Event(EVENTO));
  } catch {
    /* sin storage queda la automática */
  }
}

/** El número que ven las tarjetas: el que cargó Facu, o el automático, o una referencia. */
export function useCotizacion(): { ars: number; manual: boolean } {
  const { dolar } = useDolar();
  const [manual, setManual] = useState<number | null>(null);
  useEffect(() => {
    const leer = () => setManual(leerCotizacion());
    leer();
    window.addEventListener(EVENTO, leer);
    window.addEventListener("storage", leer);
    return () => {
      window.removeEventListener(EVENTO, leer);
      window.removeEventListener("storage", leer);
    };
  }, []);
  return { ars: manual ?? dolar?.ars ?? COTIZACION_REFERENCIA, manual: manual !== null };
}
