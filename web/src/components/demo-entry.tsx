"use client";

/**
 * Entrada directa a la demo: /?demo=1 o /proyectos/?demo=1 abre la cuenta de jurado sin pasar por
 * la puerta. Es el link que va en el README, asi el jurado cae adentro con un toque.
 */

import { useEffect } from "react";

import { entrarDemo, sesion } from "@/lib/accounts";

export default function EntradaDemo() {
  useEffect(() => {
    if (new URLSearchParams(location.search).get("demo") !== "1") return;
    if (sesion()) return;
    void entrarDemo().then((nueva) => {
      if (nueva) location.replace(location.pathname);
    });
  }, []);
  return null;
}
