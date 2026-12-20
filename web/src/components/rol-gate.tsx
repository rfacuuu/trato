"use client";

/**
 * La pregunta del rol, en toda la app. Antes vivía solo adentro de Proyectos: el jurado que se
 * quedaba en Inicio nunca la veía. Se muestra una sola vez por navegador (elegir o "Ahora no"
 * cuentan como respuesta) y después se cambia desde "Cambiar rol" en Proyectos.
 */

import { useEffect, useState } from "react";

import Onboarding from "@/components/onboarding";
import { marcarRolPreguntado, rolPreguntado, useRol } from "@/lib/roles";

export default function RolGate() {
  const [rol] = useRol();
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    // `undefined` es "todavía no se leyó": no se pregunta hasta saber si ya hay rol guardado.
    if (rol === undefined) return;
    if (rol === null && !rolPreguntado()) setAbierto(true);
  }, [rol]);

  if (!abierto) return null;
  return <Onboarding actual={rol ?? null} onDone={() => { marcarRolPreguntado(); setAbierto(false); }} />;
}
