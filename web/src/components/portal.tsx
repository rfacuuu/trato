"use client";

/**
 * Una hoja que sube (login, rol, cuenta) tiene que quedar por encima de la barra inferior y del
 * contenido. El contenedor de la página arma su propio contexto de apilado para el gradiente, así
 * que la hoja se monta en el body: sin esto quedaba en el flujo, debajo de la barra.
 */

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function Portal({ children }: { children: React.ReactNode }) {
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);
  if (!montado) return null;
  return createPortal(children, document.body);
}
