import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S18() {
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
        <span className="chip-glass"><svg className="i"><use href="#i-x"/></svg>Rechazado</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Volvió a tu lista</div>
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
      <div className="card-head" style={{paddingBottom:'6px'}}>
        <span className="label">Por qué</span>
        <span className="chip bad">Falta una parte</span>
      </div>
      <div className="why" style={{background:'#f6f6f8',borderRadius:'16px',padding:'11px 13px',fontSize:'13.5px',lineHeight:1.45}}>“Faltan las páginas de aplicaciones y el pack de stickers que estaban en el trato.”</div>
    </div>

    <div className="card tight">
      <div className="card-head" style={{paddingBottom:'4px'}}>
        <span className="label">Esta parte</span>
      </div>
      <ol className="tl">
        <li className="done">
          <b></b>
          <div><div className="t1">Entregaste</div><div className="t2">hoy 14:20</div></div>
        </li>
        <li className="done">
          <b></b>
          <div><div className="t1">Facu rechazó</div><div className="t2">hoy 17:10 · falta una parte</div></div>
        </li>
        <li className="now">
          <b></b>
          <div><div className="t1">Te toca entregarla de nuevo</div><div className="t2">sin plazo para volver a entregar</div></div>
        </li>
      </ol>
    </div>

    <button className="pillbtn accent" style={{height:'54px',marginTop:'18px'}}>Entregar de nuevo<svg className="i"><use href="#i-arrow-up-right"/></svg></button>

    <div className="footnote">
      <svg className="i"><use href="#i-info"/></svg>
      <span>No se movió plata. Tu parte sigue en el proyecto: la cobrás cuando la entregues y Facu la apruebe.</span>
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
