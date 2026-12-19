import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S23() {
  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div>
      <h2 className="ptitle">Fotografía de producto</h2>
      <div className="pmeta">Identidad Coyuyo · nueva entrega</div>
    </div>
    <span className="spacer"></span>
    <button className="iconbtn plain"><More size={20} /></button>
  </header>

  <main className="main">
    <div className="hero soft">
      <div className="hero-top">
        <span className="chip-glass"><svg className="i"><use href="#i-clock"/></svg>Sin pagar</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Tu parte</div>
        <div className="hero-amount">$150,00</div>
        <div className="hero-sub">25% de la entrega</div>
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
        <span className="av av-a">F</span>
        <div className="txt">
          <div className="t1">Facu sumó esta entrega</div>
          <div className="t2">hoy 18:20 · esperando que el cliente pague</div>
        </div>
      </div>
      <div className="footnote" style={{margin:'12px 0 0'}}>
        <svg className="i"><use href="#i-info"/></svg>
        <span>Cuando el cliente paga, la plata entra al contrato y ahí sí podés marcar la entrega. Antes de eso no hay nada que liberar.</span>
      </div>
    </div>

    <button className="pillbtn" style={{height:'54px',marginTop:'14px',background:'#ececef',color:'#a2a3ab',cursor:'not-allowed'}} disabled>Marcar entregada</button>

    <div className="footnote">
      <svg className="i"><use href="#i-lock-simple"/></svg>
      <span>El botón se destraba solo cuando el pago aparece en el contrato. No hace falta que Facu te avise.</span>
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
