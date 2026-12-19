"use client";

/**
 * La sesión de la app: se entra con usuario y clave contra el worker, y la sesión dice con qué
 * cuenta se firma. Nada de esto decide permisos acá: el worker valida las credenciales y firma
 * solo si el token de la sesión corresponde a la cuenta pedida.
 */

import { useEffect, useState } from "react";

export type CuentaId = "demo" | "mia";

export type Cuenta = {
  id: CuentaId;
  nombre: string;
  detalle: string;
  direccion: string;
};

export type Sesion = {
  token: string;
  cuenta: CuentaId;
  nombre: string;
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

const CLAVE = "trato.sesion";
const EVENTO = "trato-cuenta";

export function sesion(): Sesion | null {
  if (typeof window === "undefined") return null;
  try {
    const crudo = window.localStorage.getItem(CLAVE);
    if (!crudo) return null;
    const datos = JSON.parse(crudo) as Sesion;
    if (!datos?.token || !CUENTAS.some((cuenta) => cuenta.id === datos.cuenta)) return null;
    return datos;
  } catch {
    return null;
  }
}

export function guardarSesion(nueva: Sesion): void {
  window.localStorage.setItem(CLAVE, JSON.stringify(nueva));
  window.dispatchEvent(new Event(EVENTO));
}

export function salir(): void {
  window.localStorage.removeItem(CLAVE);
  window.dispatchEvent(new Event(EVENTO));
}

export function cuentaActual(): Cuenta | null {
  const actual = sesion();
  return actual ? CUENTAS.find((cuenta) => cuenta.id === actual.cuenta) ?? null : null;
}

export function useSesion(): Sesion | null {
  const [actual, setActual] = useState<Sesion | null>(null);
  useEffect(() => {
    setActual(sesion());
    const cambia = () => setActual(sesion());
    window.addEventListener(EVENTO, cambia);
    return () => window.removeEventListener(EVENTO, cambia);
  }, []);
  return actual;
}

export function useCuenta(): Cuenta | null {
  const actual = useSesion();
  return actual ? CUENTAS.find((cuenta) => cuenta.id === actual.cuenta) ?? null : null;
}

/** Lee si la credencial de jurado está abierta (solo la cuenta dueña puede verlo y cambiarlo). */
export async function estadoJurado(token: string): Promise<boolean | null> {
  const proxy = process.env.NEXT_PUBLIC_GATEWAY_PROXY ?? "";
  try {
    const r = await fetch(`${proxy.replace(/\/+$/, "")}/admin/jurado`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!r.ok) return null;
    const cuerpo = (await r.json()) as { activo?: boolean };
    return Boolean(cuerpo.activo);
  } catch {
    return null;
  }
}

export async function cambiarJurado(token: string, activo: boolean): Promise<boolean | null> {
  const proxy = process.env.NEXT_PUBLIC_GATEWAY_PROXY ?? "";
  try {
    const r = await fetch(`${proxy.replace(/\/+$/, "")}/admin/jurado`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ activo }),
    });
    if (!r.ok) return null;
    const cuerpo = (await r.json()) as { activo?: boolean };
    return Boolean(cuerpo.activo);
  } catch {
    return null;
  }
}
