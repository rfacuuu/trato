import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S13() {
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
        <span className="chip-glass"><svg className="i"><use href="#i-seal-check"/></svg>Aprobado</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Listo para cobrar</div>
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

    <button className="pillbtn accent" style={{height:'56px',marginTop:'48px'}}>Cobrar $120,00<svg className="i"><use href="#i-download-simple"/></svg></button>

    <div className="card tight" style={{marginTop:'4px'}}>
      <div className="mv" style={{paddingTop:0}}>
        <span className="av av-a">F</span>
        <div className="txt">
          <div className="t1">Facu aprobó tu entrega</div>
          <div className="t2">hoy 16:05 · queda en el historial del proyecto</div>
        </div>
      </div>
    </div>

    <div className="footnote">
      <svg className="i"><use href="#i-wallet"/></svg>
      <span>Se acredita en tu wallet de Stellar. Después de cobrar, esa parte queda cerrada.</span>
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
