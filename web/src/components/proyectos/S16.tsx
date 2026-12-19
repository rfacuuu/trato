import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S16() {
  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div>
      <h2 className="ptitle">Identidad Coyuyo</h2>
      <div className="pmeta">Coyuyo Café · 4 personas</div>
    </div>
    <span className="spacer"></span>
    <button className="iconbtn plain"><More size={20} /></button>
  </header>

  <main className="main">
    <div className="hero">
      <div className="hero-top">
        <span className="chip-glass"><svg className="i"><use href="#i-shield-check"/></svg>En escrow</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Total del proyecto</div>
        <div className="hero-amount">$1.200,00<span className="cur">USDC</span></div>
      </div>
      <div className="stack">
        <span className="av av-a">F</span>
        <span className="av av-b">S</span>
        <span className="av av-c">N</span>
        <span className="av av-d">J</span>
      </div>
    </div>

    <div className="card" style={{marginTop:'6px'}}>
      <div className="card-head" style={{paddingBottom:'2px'}}>
        <span className="label">Equipo</span>
        <a className="link" href="#">Reparto</a>
      </div>
      <div className="list">
        <div className="row">
          <span className="av av-a av-row">F</span>
          <div className="txt"><div className="t1">Facu <span className="you">Vos</span></div><div className="t2">Admin</div></div>
          <span className="pct-sm">40%</span>
        </div>
        <div className="row">
          <span className="av av-b av-row">S</span>
          <div className="txt"><div className="t1">Sofía</div><div className="t2">En revisión</div></div>
          <span className="pct-sm">25%</span>
        </div>
        <div className="row">
          <span className="av av-c av-row">N</span>
          <div className="txt"><div className="t1">Nico</div><div className="t2">En revisión</div></div>
          <span className="pct-sm">20%</span>
        </div>
        <div className="row">
          <span className="av av-d av-row">J</span>
          <div className="txt"><div className="t1">Juli</div><div className="t2">Trabajando</div></div>
          <span className="pct-sm">15%</span>
        </div>
      </div>
    </div>

    <button className="pillbtn dark" style={{marginTop:'2px'}}>Revisar 2 entregas</button>
    <div className="footnote">
      <svg className="i"><use href="#i-lock-simple"/></svg>
      <span>Cada parte se libera cuando aprobás la entrega de esa persona. El reparto no cambia sin tu firma.</span>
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
