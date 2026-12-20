"use client";

/**
 * Con qué sombrero entra cada persona. No cambia permisos (eso lo decide la cuenta y el worker):
 * cambia el vocabulario y el orden de la pantalla, para que un cliente no tenga que leer "reparto"
 * ni "basis points" antes de pagar.
 */

import { useEffect, useState } from "react";

export type Rol = "cliente" | "equipo";

const CLAVE = "trato.rol";
const EVENTO = "trato-rol";

export function leerRol(): Rol | null {
  if (typeof window === "undefined") return null;
  try {
    const valor = window.localStorage.getItem(CLAVE);
    return valor === "cliente" || valor === "equipo" ? valor : null;
  } catch {
    return null;
  }
}

export function guardarRol(rol: Rol | null) {
  try {
    if (rol) window.localStorage.setItem(CLAVE, rol);
    else window.localStorage.removeItem(CLAVE);
  } catch {
    /* sin storage se vuelve a preguntar la próxima vez */
  }
  window.dispatchEvent(new Event(EVENTO));
}

/**
 * `undefined` es "todavía no se leyó" y `null` es "no eligió". La diferencia importa: si el
 * onboarding se abre con el valor inicial, vuelve a aparecer en cada recarga aunque ya haya rol.
 */
export function useRol(): [Rol | null | undefined, (rol: Rol | null) => void] {
  const [rol, setRol] = useState<Rol | null | undefined>(undefined);
  useEffect(() => {
    setRol(leerRol());
    const cambia = () => setRol(leerRol());
    window.addEventListener(EVENTO, cambia);
    return () => window.removeEventListener(EVENTO, cambia);
  }, []);
  return [rol, (nuevo: Rol | null) => guardarRol(nuevo)];
}

export const NOMBRE_ROL: Record<Rol, string> = { cliente: "Cliente", equipo: "Equipo" };

/**
 * Si ya se preguntó el rol, aunque la persona haya dicho "Ahora no". Sin esto la pregunta volvía a
 * aparecer cada vez que se entra a la app desde otra pantalla.
 */
const CLAVE_PREGUNTADO = "trato.rol.preguntado";

export function rolPreguntado(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(CLAVE_PREGUNTADO) === "1";
  } catch {
    return true;
  }
}

export function marcarRolPreguntado(): void {
  try {
    window.localStorage.setItem(CLAVE_PREGUNTADO, "1");
  } catch {
    /* sin storage se vuelve a preguntar la próxima vez */
  }
}
