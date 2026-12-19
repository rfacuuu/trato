import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S10() {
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
        <span className="chip-glass"><svg className="i"><use href="#i-hourglass"/></svg>Trabajando</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Tu parte</div>
        <div className="hero-amount">$300,00</div>
        <div className="hero-sub">25% del proyecto</div>
      </div>
      <div className="stack">
        <span className="av av-a">F</span>
        <span className="av av-b">S</span>
        <span className="av av-c">N</span>
        <span className="av av-d">J</span>
      </div>
    </div>

    <div className="card" style={{marginTop:'6px'}}>
      <div className="card-head" style={{paddingBottom:'4px'}}>
        <span className="label">Tus entregas</span>
      </div>
      <div className="list">
        <div className="row">
          <div className="txt"><div className="t1">Logo y símbolo</div><div className="t2">Cobrada</div></div>
          <svg className="i sm" style={{color:'var(--muted)'}}><use href="#i-check-circle"/></svg>
        </div>
        <div className="row" style={{alignItems:'flex-start'}}>
          <div className="txt">
            <div className="t1">Manual de marca</div>
            <div className="t2">Te toca entregarlo</div>
            <button className="mini-btn">Marcar entregada</button>
          </div>
        </div>
        <div className="row">
          <div className="txt"><div className="t1">Landing</div><div className="t2">Sin empezar</div></div>
          <span className="chip">Después</span>
        </div>
      </div>
    </div>

    <div className="card tight">
      <div className="card-head" style={{paddingBottom:'2px'}}>
        <span className="label">Actividad</span>
        <a className="link" href="#">Ver todo</a>
      </div>
      <div className="mv" style={{paddingTop:'10px'}}>
        <span className="av av-a">F</span>
        <div className="txt">
          <div className="t1">Facu aprobó “Logo y símbolo”</div>
          <div className="t2">hace 2 días</div>
        </div>
      </div>
      <div className="mv" style={{paddingTop:'12px'}}>
        <span className="av av-c">N</span>
        <div className="txt">
          <div className="t1">Nico entregó “Landing”</div>
          <div className="t2">ayer</div>
        </div>
      </div>
    </div>

    <div className="footnote">
      <svg className="i"><use href="#i-shield-check"/></svg>
      <span>Facu aprueba cada entrega antes de liberar la plata. Cuando la aprueba, la cobrás vos.</span>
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
