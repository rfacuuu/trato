import { ChevronLeft } from "@wonder-design/icons-react";

export default function S14() {
  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div><h2 className="ptitle">Revisión</h2></div>
    <span className="spacer"></span>
    <span className="chip warn">2 esperando</span>
  </header>

  <main className="main">
    <h1 className="screen-title">Esperando tu OK</h1>
    <p className="screen-sub">Aprobás vos. Hasta que no lo hacés, la plata de esa parte no se libera.</p>

    <div className="request">
      <div className="top">
        <span className="av av-b">S</span>
        <div className="txt">
          <div className="t1">Sofía · Manual de marca</div>
          <div className="t2">marcó entregado hace 3 h · vence en 5 días</div>
        </div>
      </div>
      <div className="why">“Manual de 24 páginas y los assets en el Drive del proyecto.”</div>
      <div className="btns">
        <button className="pillbtn">Rechazar</button>
        <button className="pillbtn accent">Aprobar</button>
      </div>
    </div>

    <div className="request">
      <div className="top">
        <span className="av av-c">N</span>
        <div className="txt">
          <div className="t1">Nico · Landing</div>
          <div className="t2">marcó entregado ayer · vence en 4 días</div>
        </div>
      </div>
      <div className="why">“Landing publicada en el dominio de prueba, con el formulario andando.”</div>
      <div className="btns">
        <button className="pillbtn">Rechazar</button>
        <button className="pillbtn accent">Aprobar</button>
      </div>
    </div>

    <div className="footnote">
      <svg className="i"><use href="#i-info"/></svg>
      <span>Si no respondés en 5 días el colaborador recibe un aviso y puede recordártelo. La plata no se libera sola.</span>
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
