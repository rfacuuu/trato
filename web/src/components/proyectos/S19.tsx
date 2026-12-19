import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S19() {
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
    <div className="hero">
      <div className="hero-top">
        <span className="chip-glass"><svg className="i"><use href="#i-seal-check"/></svg>Cobrado</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Cobraste</div>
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
      <div className="mv" style={{paddingTop:0}}>
        <span className="av av-b">S</span>
        <div className="txt">
          <div className="t1">Se acreditó en tu wallet de Stellar</div>
          <div className="t2">hoy 17:02 · 8f3a…c21 en el explorador</div>
        </div>
      </div>
    </div>

    <div className="card tight">
      <div className="card-head" style={{paddingBottom:'2px'}}>
        <span className="label">Qué sigue</span>
      </div>
      <div className="list">
        <div className="row" style={{alignItems:'flex-start'}}>
          <div className="txt">
            <div className="t1">Landing</div>
            <div className="t2">Te toca entregarlo</div>
            <button className="mini-btn">Marcar entregada</button>
          </div>
        </div>
      </div>
    </div>

    <div className="footnote">
      <svg className="i"><use href="#i-wallet"/></svg>
      <span>De este proyecto te falta cobrar $60,00. El manual quedó cerrado y no se puede volver atrás.</span>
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
