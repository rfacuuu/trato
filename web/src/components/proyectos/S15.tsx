import { ChevronLeft } from "@wonder-design/icons-react";

export default function S15() {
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
  </main>

  <div className="backdrop">
    <div className="sheet">
      <div className="grab"></div>
      <h2>Rechazar la entrega</h2>
      <p className="sub">Sofía · Manual de marca</p>
      <div className="motivos">
        <span className="motivo on">Falta una parte</span>
        <span className="motivo">No es lo acordado</span>
        <span className="motivo">Calidad</span>
        <span className="motivo">Otro</span>
      </div>
      <div className="note-input">Faltan las páginas de aplicaciones y el pack de stickers que estaban en el trato.</div>
      <p className="sub" style={{margin:'0 0 4px'}}>Sofía vuelve a “Trabajando”, ve el motivo y puede entregar de nuevo. No se mueve plata.</p>
      <div className="actions">
        <button className="pillbtn ghost-btn" style={{flex:'0 0 auto',padding:'0 22px'}}>Cancelar</button>
        <button className="pillbtn dark">Rechazar entrega</button>
      </div>
    </div>
  </div>
</section>

  );
}
