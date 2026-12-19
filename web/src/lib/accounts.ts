"use client";

/**
 * Las dos cuentas de la demo, con su dirección pública de Stellar testnet. No hay wallet ni
 * login externo: se elige una y la app lee esa cuenta de la cadena. Las llaves no viven acá.
 */

import { useEffect, useState } from "react";

export type CuentaId = "demo" | "mia";

export type Cuenta = {
  id: CuentaId;
  nombre: string;
  detalle: string;
  direccion: string;
};

export const CUENTAS: Cuenta[] = [
  {
    id: "demo",
    nombre: "Cuenta demo",
    detalle: "Para jurados · ya fondeada en testnet",
    direccion: "GCOOYPF6UOJVGCKTPJCGMUGZ7RZEMXI2ZKG7ZUB4NRQFQDWAAXZEH572",
  },
  {
    id: "mia",
    nombre: "Mi cuenta",
    detalle: "La que uso para probar los tratos",
    direccion: "GB26UMBVJSR36WFIJJKAT7W2RRLUM75KAUF7ZKOROJFMYGAJGC6WDGHI",
  },
];

const CLAVE = "trato.cuenta";
const EVENTO = "trato-cuenta";

export function cuentaActual(): Cuenta | null {
  if (typeof window === "undefined") return null;
  const id = window.localStorage.getItem(CLAVE);
  return CUENTAS.find((cuenta) => cuenta.id === id) ?? null;
}

export function elegirCuenta(id: CuentaId): void {
  window.localStorage.setItem(CLAVE, id);
  window.dispatchEvent(new Event(EVENTO));
}

export function salir(): void {
  window.localStorage.removeItem(CLAVE);
  window.dispatchEvent(new Event(EVENTO));
}

export function useCuenta(): Cuenta | null {
  const [cuenta, setCuenta] = useState<Cuenta | null>(null);
  useEffect(() => {
    setCuenta(cuentaActual());
    const cambia = () => setCuenta(cuentaActual());
    window.addEventListener(EVENTO, cambia);
    return () => window.removeEventListener(EVENTO, cambia);
  }, []);
  return cuenta;
}
