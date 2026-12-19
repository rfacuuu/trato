"use client";

/**
 * El acceso para jurados: un link propio, separado de la app. Antes de la hora de apertura
 * muestra cuando se habilita, sin 404. A partir de esa hora entra solo a la cuenta de jurado,
 * sin wallet, sin seed y sin configurar nada, y cae en Proyectos con los tres tratos armados.
 */

import Link from "next/link";
import { useEffect, useState } from "react";

import { TratoLockup } from "@/components/marks";
import { entrarDemo } from "@/lib/accounts";

const DESDE = process.env.NEXT_PUBLIC_JURADOS_DESDE ?? "2026-12-20T13:00:00Z";

function cuando(iso: string): string {
  const fecha = new Date(iso);
  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "America/Argentina/Buenos_Aires",
  }).format(fecha).replace(",", " a las");
}

export default function JuradosPage() {
  const [estado, setEstado] = useState<"mirando" | "cerrado" | "abriendo" | "error">("mirando");

  useEffect(() => {
    const desde = Date.parse(DESDE);
    if (Number.isFinite(desde) && Date.now() < desde) {
      setEstado("cerrado");
      return;
    }
    setEstado("abriendo");
    void entrarDemo().then((sesion) => {
      if (sesion) location.replace("/trato/app/proyectos/");
      else setEstado("error");
    });
  }, []);

  return (
    <div className="app grad-page">
      <main className="main jurados">
        <div className="jurados-card">
          <span className="brand"><TratoLockup height={19} /></span>
          <h1 className="screen-title">Acceso para jurados</h1>
          {estado === "cerrado" && <>
            <p className="screen-sub">El acceso para jurados se habilita el {cuando(DESDE)}.</p>
            <p className="of">Volvé a este mismo link a esa hora: entrás directo, sin wallet ni clave, a una cuenta con tres tratos ya armados en Stellar testnet.</p>
            <Link className="link" href="/proyectos/">Ver la app mientras tanto</Link>
          </>}
          {estado === "abriendo" && <p className="screen-sub">Abriendo el acceso…</p>}
          {estado === "error" && <>
            <p className="screen-sub">No pude abrir el acceso. Probá de nuevo en un minuto.</p>
            <Link className="link" href="/proyectos/">Ir a la app</Link>
          </>}
        </div>
      </main>
    </div>
  );
}
