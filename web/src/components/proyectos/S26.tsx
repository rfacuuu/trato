import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S26() {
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
    <div className="hero soft">
      <div className="hero-top">
        <span className="chip-glass"><svg className="i"><use href="#i-x"/></svg>Cancelado</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">La plata volvió al cliente</div>
        <div className="hero-amount">$1.200,00</div>
        <div className="hero-sub">antes de que nadie cobrara</div>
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
          <div><div className="t1">El cliente pagó el proyecto</div><div className="t2">10 dic</div></div>
        </li>
        <li className="done">
          <b></b>
          <div><div className="t1">Facu canceló las 3 entregas</div><div className="t2">hoy 18:40 · nadie había cobrado</div></div>
        </li>
        <li className="now">
          <b></b>
          <div><div className="t1">El contrato le devolvió la plata</div><div className="t2">$1.200,00 al cliente, mismo día</div></div>
        </li>
      </ol>
    </div>

    <div className="card tight">
      <div className="mv" style={{paddingTop:0}}>
        <span className="av av-a">F</span>
        <div className="txt">
          <div className="t1">Si ya habías entregado algo</div>
          <div className="t2">Hablá con Facu: el contrato no deja cobrar después del reembolso.</div>
        </div>
      </div>
    </div>

    <div className="footnote">
      <svg className="i"><use href="#i-lock-simple"/></svg>
      <span>Una entrega solo se puede cancelar mientras nadie cobró. Si alguien ya cobró su parte, el reembolso no está disponible.</span>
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
