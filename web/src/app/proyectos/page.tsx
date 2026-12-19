"use client";

import { useState } from "react";
import "./proyectos.css";
import Sprite from "@/components/proyectos/Sprite";
import S01 from "@/components/proyectos/S01";
import S02 from "@/components/proyectos/S02";
import S03 from "@/components/proyectos/S03";
import S04 from "@/components/proyectos/S04";
import S05 from "@/components/proyectos/S05";
import S06 from "@/components/proyectos/S06";
import S07 from "@/components/proyectos/S07";
import S10 from "@/components/proyectos/S10";
import S11 from "@/components/proyectos/S11";
import S12 from "@/components/proyectos/S12";
import S13 from "@/components/proyectos/S13";
import S14 from "@/components/proyectos/S14";
import S15 from "@/components/proyectos/S15";
import S16 from "@/components/proyectos/S16";
import S18 from "@/components/proyectos/S18";
import S19 from "@/components/proyectos/S19";
import S20 from "@/components/proyectos/S20";
import S21 from "@/components/proyectos/S21";
import S22 from "@/components/proyectos/S22";

type Screen = "lista"|"proyecto"|"reparto"|"repartoColab"|"pedirCambio"|"pedidos"|"crear"|"colab"|"marcar"|"revision"|"aprobado"|"adminRevision"|"rechazar"|"adminProyecto"|"rechazado"|"cobrado"|"nuevaEntrega"|"cerrar"|"invitacion";

const BACK: Partial<Record<Screen, Screen>> = {
  proyecto: "lista", reparto: "proyecto", repartoColab: "proyecto", pedidos: "lista", crear: "lista",
  pedirCambio: "repartoColab", marcar: "colab", revision: "colab", aprobado: "colab", colab: "invitacion",
  adminRevision: "proyecto", rechazar: "adminRevision", adminProyecto: "lista", rechazado: "colab",
  cobrado: "proyecto", nuevaEntrega: "proyecto", cerrar: "proyecto", invitacion: "lista",
};

export default function Proyectos() {
  const [screen, setScreen] = useState<Screen>("lista");
  const go = (next: Screen) => setScreen(next);

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const el = event.target as HTMLElement;
    const clickable = el.closest("a,button");
    const label = clickable?.textContent?.trim() ?? "";
    if (clickable?.tagName === "A") event.preventDefault();

    if (el.closest(".tabbar")) {
      const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      const dest: Record<string, string> = {
        Inicio: `${base}/`,
        Enviar: `${base}/?tab=enviar`,
        Recibir: `${base}/?tab=recibir`,
        Proyectos: `${base}/proyectos/`,
        Agente: `${base}/?tab=agente`,
      };
      const to = dest[label];
      if (to && !to.endsWith("/proyectos/")) window.location.href = to;
      return;
    }

    if (el.closest(".iconbtn.plain")) {
      const back = BACK[screen];
      if (back) go(back);
      return;
    }

    if (screen === "lista") {
      if (/nuevo proyecto/i.test(label)) return go("crear");
      const card = el.closest(".pcard");
      if (card) return go(card.querySelector(".chip.warn") ? "pedidos" : "proyecto");
      return;
    }
    if (screen === "proyecto") {
      if (/editar/i.test(label)) return go("reparto");
      if (/cobrar/i.test(label)) return go("cobrado");
      if (/ver todo/i.test(label)) return go("adminRevision");
      if (el.closest(".av")) return go("repartoColab");
      return;
    }
    if (screen === "reparto" && /guardar/i.test(label)) return go("proyecto");
    if (screen === "repartoColab" && /pedir/i.test(label)) return go("pedirCambio");
    if (screen === "pedirCambio") {
      if (/enviar pedido/i.test(label)) return go("pedidos");
      if (/cancelar/i.test(label)) return go("repartoColab");
      return;
    }
    if (screen === "pedidos" && /aceptar|rechazar/i.test(label)) return go("proyecto");
    if (screen === "crear" && /crear proyecto/i.test(label)) return go("lista");
    if (screen === "invitacion") {
      if (/aceptar/i.test(label)) return go("colab");
      if (/pedir/i.test(label)) return go("pedirCambio");
      return;
    }
    if (screen === "colab" && /marcar entregada/i.test(label)) return go("marcar");
    if (screen === "marcar") {
      if (/cancelar/i.test(label)) return go("colab");
      if (/marcar como entregada/i.test(label)) return go("revision");
      return;
    }
    if (screen === "aprobado" && /cobrar/i.test(label)) return go("cobrado");
    if (screen === "adminRevision") {
      if (/aprobar/i.test(label)) return go("aprobado");
      if (/rechazar/i.test(label)) return go("rechazar");
      return;
    }
    if (screen === "rechazar") {
      if (/rechazar entrega/i.test(label)) return go("rechazado");
      if (/cancelar/i.test(label)) return go("adminRevision");
      return;
    }
    if (screen === "adminProyecto" && /revisar/i.test(label)) return go("adminRevision");
    if (screen === "nuevaEntrega" && /crear entrega/i.test(label)) return go("proyecto");
    if (screen === "cerrar" && /cerrar el proyecto/i.test(label)) return go("proyecto");
  }

  return (
    <div className="proy" onClick={handleClick}>
      <Sprite />
      <div className="proy-stage">
        {screen === "lista" && <S01 />}
        {screen === "proyecto" && <S02 />}
        {screen === "reparto" && <S03 />}
        {screen === "repartoColab" && <S04 />}
        {screen === "pedirCambio" && <S05 />}
        {screen === "pedidos" && <S06 />}
        {screen === "crear" && <S07 />}
        {screen === "colab" && <S10 />}
        {screen === "marcar" && <S11 />}
        {screen === "revision" && <S12 />}
        {screen === "aprobado" && <S13 />}
        {screen === "adminRevision" && <S14 />}
        {screen === "rechazar" && <S15 />}
        {screen === "adminProyecto" && <S16 />}
        {screen === "rechazado" && <S18 />}
        {screen === "cobrado" && <S19 />}
        {screen === "nuevaEntrega" && <S20 />}
        {screen === "cerrar" && <S21 />}
        {screen === "invitacion" && <S22 />}
      </div>
    </div>
  );
}
