"use client";

import { useState } from "react";
import "./proyectos.css";
import Sprite from "@/components/proyectos/Sprite";
import S01 from "@/components/proyectos/S01";
import S02 from "@/components/proyectos/S02";
import S03 from "@/components/proyectos/S03";
import S04 from "@/components/proyectos/S04";
import S06 from "@/components/proyectos/S06";

type Screen = "lista" | "proyecto" | "reparto" | "repartoColab" | "pedidos";

const BACK: Record<Screen, Screen | null> = {
  lista: null,
  proyecto: "lista",
  reparto: "proyecto",
  repartoColab: "proyecto",
  pedidos: "lista",
};

export default function Proyectos() {
  const [screen, setScreen] = useState<Screen>("lista");

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const el = event.target as HTMLElement;
    const clickable = el.closest("a,button");
    const label = clickable?.textContent?.trim() ?? "";
    if (clickable?.tagName === "A") event.preventDefault();

    if (el.closest(".iconbtn.plain")) {
      const back = BACK[screen];
      if (back) setScreen(back);
      return;
    }

    if (screen === "lista") {
      const card = el.closest(".pcard");
      if (card) {
        setScreen(card.querySelector(".chip.warn") ? "pedidos" : "proyecto");
      }
      return;
    }

    if (screen === "proyecto") {
      if (/editar/i.test(label)) setScreen("reparto");
      else if (el.closest(".av")) setScreen("repartoColab");
      return;
    }

    if (screen === "reparto" && /guardar/i.test(label)) {
      setScreen("proyecto");
      return;
    }

    if (screen === "pedidos" && /aceptar|rechazar/i.test(label)) {
      setScreen("proyecto");
    }
  }

  return (
    <div className="proy" onClick={handleClick}>
      <Sprite />
      <div className="proy-stage">
        {screen === "lista" && <S01 />}
        {screen === "proyecto" && <S02 />}
        {screen === "reparto" && <S03 />}
        {screen === "repartoColab" && <S04 />}
        {screen === "pedidos" && <S06 />}
      </div>
    </div>
  );
}
