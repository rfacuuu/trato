import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S21() {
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
        <span className="chip-glass"><svg className="i"><use href="#i-seal-check"/></svg>Todo cobrado</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Total repartido</div>
        <div className="hero-amount">$1.200,00</div>
        <div className="hero-sub">3 entregas · 12 partes</div>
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
        <span className="label">Entregas</span>
      </div>
      <div className="list">
        <div className="row"><div className="txt"><div className="t1">Logo y símbolo</div><div className="t2">Cerrada · cobraron los 4</div></div><span className="amt">$480,00</span></div>
        <div className="row"><div className="txt"><div className="t1">Manual de marca</div><div className="t2">Cerrada · cobraron los 4</div></div><span className="amt">$480,00</span></div>
        <div className="row"><div className="txt"><div className="t1">Landing</div><div className="t2">Cerrada · cobraron los 4</div></div><span className="amt">$240,00</span></div>
      </div>
    </div>

    <button className="pillbtn dark" style={{height:'54px',marginTop:'14px'}}>Cerrar el proyecto</button>

    <div className="footnote">
      <svg className="i"><use href="#i-lock-simple"/></svg>
      <span>Cierra las 3 entregas en el contrato de una vez. Después no se puede agregar plata ni cambiar el reparto.</span>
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
