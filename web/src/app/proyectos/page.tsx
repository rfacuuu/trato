"use client";

import { useEffect, useState } from "react";
import { Tabbar, Topbar } from "@/components/chrome";
import "./proyectos.css";
import Sprite from "@/components/proyectos/Sprite";
import S01 from "@/components/proyectos/S01";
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
import S23 from "@/components/proyectos/S23";
import S24 from "@/components/proyectos/S24";
import S25 from "@/components/proyectos/S25";
import S26 from "@/components/proyectos/S26";

type Screen =
  | "lista" | "reparto" | "repartoColab" | "pedirCambio" | "pedidos" | "crear"
  | "colab" | "marcar" | "revision" | "aprobado" | "adminRevision" | "rechazar"
  | "adminProyecto" | "rechazado" | "cobrado" | "nuevaEntrega" | "cerrar"
  | "invitacion" | "sinPagar" | "errorCobrar" | "sinConexion" | "cancelado";

const BACK: Partial<Record<Screen, Screen>> = {
  crear: "lista", pedidos: "lista", adminProyecto: "lista", invitacion: "adminProyecto",
  reparto: "adminProyecto", nuevaEntrega: "adminProyecto", cerrar: "adminProyecto",
  adminRevision: "adminProyecto", rechazar: "adminRevision", sinConexion: "adminProyecto",
  colab: "invitacion", repartoColab: "colab", pedirCambio: "repartoColab", marcar: "colab",
  revision: "colab", aprobado: "colab", rechazado: "colab", cobrado: "aprobado",
  sinPagar: "colab", errorCobrar: "aprobado", cancelado: "lista",
};

const BORDES: [string, Screen][] = [
  ["Sin pagar", "sinPagar"],
  ["Error al cobrar", "errorCobrar"],
  ["Sin conexión", "sinConexion"],
  ["Reembolso", "cancelado"],
];

const POR_PARAM: Record<string, Screen> = {
  lista: "lista", reparto: "reparto", "reparto-colaborador": "repartoColab",
  "pedir-cambio": "pedirCambio", pedidos: "pedidos", crear: "crear", colab: "colab",
  marcar: "marcar", revision: "revision", aprobado: "aprobado",
  "admin-revision": "adminRevision", rechazar: "rechazar", "admin-proyecto": "adminProyecto",
  rechazado: "rechazado", cobrado: "cobrado", "nueva-entrega": "nuevaEntrega",
  cerrar: "cerrar", invitacion: "invitacion", "sin-pagar": "sinPagar",
  "error-cobrar": "errorCobrar", "sin-conexion": "sinConexion", cancelado: "cancelado",
};

export default function Proyectos() {
  const [screen, setScreen] = useState<Screen>("lista");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("pantalla");
    if (p && POR_PARAM[p]) setScreen(POR_PARAM[p]);
  }, []);
  const go = (next: Screen) => setScreen(next);

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const el = event.target as HTMLElement;
    const clickable = el.closest("a,button");
    const label = clickable?.textContent?.trim() ?? "";
    // sin acentos: "Sí," y "Si," tienen que caer en la misma regla
    const plano = label.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (clickable?.tagName === "A") event.preventDefault();

    if (el.closest(".iconbtn.plain")) {
      const back = BACK[screen];
      if (back) go(back);
      return;
    }

    if (screen === "lista") {
      const destino = el.closest<HTMLElement>("[data-go]")?.dataset.go as Screen | undefined;
      if (destino) return go(destino);
      return;
    }
    if (screen === "adminProyecto") {
      if (/revisar/i.test(label)) return go("adminRevision");
      if (/invitar/i.test(label)) return go("invitacion");
      if (/^reparto$/i.test(label)) return go("reparto");
      if (/sumar entrega/i.test(label)) return go("nuevaEntrega");
      if (/cerrar proyecto/i.test(label)) return go("cerrar");
      if (/estados/i.test(label)) return setMenu(true);
      return;
    }
    if (screen === "repartoColab" && /pedir/i.test(label)) return go("pedirCambio");
    if (screen === "pedirCambio") {
      if (/enviar pedido/i.test(label)) return go("pedidos");
      if (/cancelar/i.test(label)) return go("repartoColab");
      return;
    }
    if (screen === "pedidos" && /aceptar|rechazar/i.test(label)) return go("adminProyecto");
    if (screen === "crear" && /crear proyecto/i.test(label)) return go("adminProyecto");
    if (screen === "invitacion") {
      if (/aceptar/i.test(label)) return go("colab");
      if (/pedir/i.test(label)) return go("pedirCambio");
      return;
    }
    if (screen === "colab") {
      if (/ver reparto/i.test(label)) return go("repartoColab");
      if (/marcar entregada/i.test(label)) return go("marcar");
      return;
    }
    if (screen === "marcar") {
      if (/cancelar/i.test(label)) return go("colab");
      if (/marcar como entregada/i.test(label)) return go("revision");
      return;
    }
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
    if (screen === "rechazado" && /entregar de nuevo/i.test(label)) return go("marcar");
    if (screen === "aprobado" && /cobrar/i.test(label)) return go("cobrado");
    if (screen === "cobrado" && /marcar entregada/i.test(label)) return go("marcar");
    if (screen === "nuevaEntrega" && /crear entrega/i.test(label)) return go("adminProyecto");
    if (screen === "cerrar" && /^si, cerrar/i.test(plano)) return go("lista");
    if (screen === "sinPagar" && /marcar entregada/i.test(label)) return go("marcar");
    if (screen === "errorCobrar") {
      if (/reintentar/i.test(label)) return go("cobrado");
      if (/actualizar/i.test(label)) return go("adminProyecto");
      return;
    }
    if (screen === "sinConexion" && /reintentar/i.test(label)) return go("adminProyecto");
  }

  // Las tarjetas de la lista se abren también con Enter y espacio: son botones de verdad, no divs.
  function handleKey(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") return;
    const el = event.target as HTMLElement;
    if (el.closest("button, a, input, textarea")) return;
    const destino = el.closest<HTMLElement>("[data-go]")?.dataset.go as Screen | undefined;
    if (!destino) return;
    event.preventDefault();
    go(destino);
  }

  return (
    <div className="app grad-page">
      <Topbar />
      <main className="main">
        <div className={"proy" + (screen === "lista" ? " sin-topbar" : "")} onClick={handleClick} onKeyDown={handleKey}>
          <Sprite />
          <div className="proy-stage">
        {screen === "lista" && <S01 />}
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
        {screen === "cerrar" && <S21 onClosed={() => go("lista")} />}
        {screen === "invitacion" && <S22 />}
        {screen === "sinPagar" && <S23 />}
        {screen === "errorCobrar" && <S24 />}
        {screen === "sinConexion" && <S25 />}
        {screen === "cancelado" && <S26 />}
          </div>
        </div>
      </main>
      <Tabbar active="proyectos" />
      {menu && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setMenu(false); }}
          style={{ position: "fixed", inset: 0, background: "rgba(16,17,20,.28)", display: "flex", alignItems: "flex-end", zIndex: 60 }}
        >
          <div style={{ background: "#fff", width: "100%", maxWidth: 430, margin: "0 auto", borderRadius: "22px 22px 0 0", padding: "12px 14px 20px", boxShadow: "0 -8px 30px rgba(16,17,20,.18)" }}>
            <div style={{ width: 38, height: 4, borderRadius: 2, background: "#d3d3da", margin: "0 auto 14px" }} />
            <div style={{ fontSize: 11.5, fontWeight: 700, color: "#6e7079", letterSpacing: ".07em", textTransform: "uppercase", padding: "0 6px 6px" }}>
              Estados de borde
            </div>
            {BORDES.map(([texto, destino]) => (
              <button
                key={destino}
                onClick={() => { setMenu(false); go(destino); }}
                style={{ display: "flex", alignItems: "center", width: "100%", gap: 10, padding: "14px 6px", border: 0, borderTop: "1px solid #ececf1", background: "transparent", fontSize: 15, fontWeight: 550, color: "#101114", textAlign: "left", cursor: "pointer" }}
              >
                <span style={{ flex: 1 }}>{texto}</span>
                <svg viewBox="0 0 24 24" style={{ width: 18, height: 18, color: "#6e7079", flex: "none" }}><use href="#i-caret-right" /></svg>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
