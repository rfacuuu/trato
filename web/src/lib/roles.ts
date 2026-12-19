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

export function useRol(): [Rol | null, (rol: Rol | null) => void] {
  const [rol, setRol] = useState<Rol | null>(null);
  useEffect(() => {
    setRol(leerRol());
    const cambia = () => setRol(leerRol());
    window.addEventListener(EVENTO, cambia);
    return () => window.removeEventListener(EVENTO, cambia);
  }, []);
  return [rol, (nuevo: Rol | null) => guardarRol(nuevo)];
}

export const NOMBRE_ROL: Record<Rol, string> = { cliente: "Cliente", equipo: "Equipo" };
