"use client";

/**
 * La tira "Tus proyectos" del Inicio (mockup 08-inicio-strip): mismo markup y mismos textos,
 * con el CSS del mockup acotado bajo .pstrip para no chocar con el resto de la app.
 */

import Link from "next/link";

export default function ProyectosStrip() {
  return (
    <div className="pstrip">
      <div className="card-head">
        <span className="label">Tus proyectos</span>
        <Link className="link" href="/proyectos">
          Ver todos
        </Link>
      </div>
      <div className="strip">
        <Link className="mini-card beam" href="/proyectos">
          <div className="mini-top">
            <span className="mini-av">
              <span className="av av-a">F</span>
              <span className="av av-b">S</span>
              <span className="av av-c">N</span>
              <span className="av av-d">J</span>
            </span>
            <span className="chip ok">40%</span>
          </div>
          <div className="mini-nm">Identidad Coyuyo</div>
          <div className="mini-amt">
            $480,00 <span>de $1.200,00</span>
          </div>
          <div className="bar">
            <i style={{ width: "40%" }} />
          </div>
        </Link>
        <Link className="mini-card" href="/proyectos">
          <div className="mini-top">
            <span className="mini-av">
              <span className="av av-a">F</span>
              <span className="av av-e">M</span>
              <span className="av av-c">T</span>
            </span>
            <span className="chip">0%</span>
          </div>
          <div className="mini-nm">Landing SaltaDev</div>
          <div className="mini-amt">
            $0,00 <span>de $450,00</span>
          </div>
          <div className="bar">
            <i style={{ width: "0%" }} />
          </div>
        </Link>
      </div>
    </div>
  );
}
