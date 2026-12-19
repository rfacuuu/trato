import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S12() {
  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div>
      <h2 className="ptitle">Identidad Coyuyo</h2>
      <div className="pmeta">Coyuyo Café · $1.200,00</div>
    </div>
    <span className="spacer"></span>
    <button className="iconbtn plain"><More size={20} /></button>
  </header>

  <main className="main">
    <div className="hero soft">
      <div className="hero-top">
        <span className="chip-glass"><svg className="i"><use href="#i-hourglass"/></svg>En revisión</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Tu parte en espera</div>
        <div className="hero-amount">$120,00</div>
        <div className="hero-sub">Manual de marca</div>
      </div>
      <div className="stack">
        <span className="av av-a">F</span>
        <span className="av av-b">S</span>
        <span className="av av-c">N</span>
        <span className="av av-d">J</span>
      </div>
    </div>

    <div className="card" style={{marginTop:'6px'}}>
      <ol className="tl">
        <li className="done">
          <b></b>
          <div><div className="t1">Marcaste la entrega</div><div className="t2">hoy 14:20</div></div>
        </li>
        <li className="now">
          <b></b>
          <div><div className="t1">Facu la revisa</div><div className="t2">vence el 23 dic</div></div>
        </li>
        <li>
          <b></b>
          <div><div className="t1">Se libera y la cobrás</div><div className="t2">$120,00 a tu wallet</div></div>
        </li>
      </ol>
    </div>

    <div className="card tight">
      <div className="card-head" style={{paddingBottom:'6px'}}>
        <span className="label">Lo que entregaste</span>
        <a className="link" href="#">Ver</a>
      </div>
      <div className="why" style={{background:'#f6f6f8',borderRadius:'16px',padding:'11px 13px',fontSize:'13.5px',lineHeight:1.45}}>“Manual de 24 páginas y los assets en el Drive del proyecto.”</div>
    </div>

    <button className="pillbtn"><svg className="i"><use href="#i-bell-simple"/></svg>Recordarle a Facu</button>
    <div className="footnote">
      <svg className="i"><use href="#i-info"/></svg>
      <span>Si no responde en 5 días te avisamos. A los 10 días podés pedir que revise otro admin del proyecto. La plata no se libera sola.</span>
    </div>
  </main>

  <nav className="tabbar">
    <button className="tab"><svg className="i"><use href="#i-house"/></svg><span>Inicio</span></button>
    <button className="tab"><svg className="i"><use href="#i-paper-plane-tilt"/></svg><span>Enviar</span></button>
    <button className="tab"><svg className="i"><use href="#i-download-simple"/></svg><span>Recibir</span></button>
    <button className="tab on"><svg className="i"><use href="#i-users-three"/></svg><span>Proyectos</span></button>
    <button className="tab"><svg className="i"><use href="#i-robot"/></svg><span>Agente</span></button>
  </nav>
</section>

  );
}
