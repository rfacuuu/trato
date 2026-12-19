"use client";

/**
 * La sesión de la app: se entra con usuario y clave contra el worker, y la sesión dice con qué
 * cuenta se firma. Nada de esto decide permisos acá: el worker valida las credenciales y firma
 * solo si el token de la sesión corresponde a la cuenta pedida.
 */

import { useEffect, useState } from "react";
import testnet from "@/lib/testnet.json";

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
    direccion: testnet.accounts.demo,
  },
  {
    id: "mia",
    nombre: "Mi cuenta",
    detalle: "La que uso para probar los tratos",
    direccion: testnet.accounts.mia,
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

/**
 * Entra a la demo de jurados: un pedido al worker, sin usuario ni clave ni wallet. Es la misma
 * sesión firmada que emite /login para la cuenta demo, que solo existe en testnet.
 */
export async function entrarDemo(): Promise<Sesion | null> {
  const proxy = process.env.NEXT_PUBLIC_GATEWAY_PROXY ?? "";
  try {
    const r = await fetch(`${proxy.replace(/\/+$/, "")}/demo`, { method: "POST" });
    if (!r.ok) return null;
    const cuerpo = (await r.json()) as Partial<Sesion>;
    if (!cuerpo.token || !cuerpo.cuenta) return null;
    const sesion: Sesion = { token: cuerpo.token, cuenta: cuerpo.cuenta, nombre: cuerpo.nombre ?? "Cuenta demo" };
    guardarSesion(sesion);
    return sesion;
  } catch {
    return null;
  }
}

/** Cuando se habilita la cuenta de jurados en el selector. Se cambia aca y listo. */
export const JURADOS_DESDE = process.env.NEXT_PUBLIC_JURADOS_DESDE ?? "2026-12-20T13:00:00Z";

export function juradosDisponible(ahora: number = Date.now()): boolean {
  const desde = Date.parse(JURADOS_DESDE);
  return !Number.isFinite(desde) || ahora >= desde;
}

export function esDemo(sesion: Sesion | null): boolean {
  return sesion?.cuenta === "demo";
}

/** Vuelve la demo a su estado inicial: borra lo que la app guardó en este navegador, menos la sesión. */
export function reiniciarDemo(): void {
  if (typeof window === "undefined") return;
  const claves: string[] = [];
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const clave = window.localStorage.key(i);
    if (clave && clave.startsWith("trato.") && clave !== CLAVE) claves.push(clave);
  }
  for (const clave of claves) window.localStorage.removeItem(clave);
  window.dispatchEvent(new Event(EVENTO));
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
