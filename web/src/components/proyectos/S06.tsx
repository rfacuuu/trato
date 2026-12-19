import { ChevronLeft } from "@wonder-design/icons-react";

export default function S06() {
  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div><h2 className="ptitle">Pedidos</h2></div>
    <span className="spacer"></span>
    <span className="chip warn">1 pendiente</span>
  </header>

  <main className="main">
    <h1 className="screen-title">Pedidos de reparto</h1>
    <p className="screen-sub">Cambios que pidió el equipo. Los resolvés vos.</p>

    <div className="request">
      <div className="top">
        <span className="av av-b">S</span>
        <div className="txt">
          <div className="t1">Sofía pidió cambiar su parte</div>
          <div className="t2">hace 2 h · 25% → 30%</div>
        </div>
        <span className="chip warn">Pendiente</span>
      </div>
      <div className="why">“Sumé las ilustraciones del manual y el pack de stickers. Con eso creo que 30% refleja mejor lo que hice.”</div>
      <div className="btns">
        <button className="pillbtn">Rechazar</button>
        <button className="pillbtn dark">Aceptar</button>
      </div>
    </div>

    <div className="footnote" style={{padding:'2px 6px'}}>
      <svg className="i"><use href="#i-warning-circle"/></svg>
      <span>Este proyecto ya tiene plata adentro: el contrato no deja reescribir el reparto de lo que está en escrow. Si aceptás, el 30% entra en la próxima entrega y queda anotado acá.</span>
    </div>

    <div className="card tight" style={{marginTop:'2px'}}>
      <div className="card-head" style={{paddingBottom:'4px'}}><span className="label">Resueltos</span></div>
      <div className="list">
        <div className="row">
          <div className="txt"><div className="t1">Nico · 18% → 20%</div><div className="t2">12 dic · aplicado en “Manual de marca”</div></div>
          <span className="chip ok">Aceptado</span>
        </div>
        <div className="row">
          <div className="txt"><div className="t1">Juli · 15% → 18%</div><div className="t2">10 dic · “El trabajo no cambió”</div></div>
          <span className="chip">Rechazado</span>
        </div>
      </div>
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
