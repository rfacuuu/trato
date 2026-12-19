import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S22() {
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
    <h1 className="screen-title">Facu te sumó al proyecto</h1>
    <p className="screen-sub">Aceptá tu parte para entrar. Desde ese momento podés marcar entregas.</p>

    <div className="card">
      <div className="card-head">
        <span className="label">Tu parte</span>
      </div>
      <div style={{display:'flex',alignItems:'baseline',gap:'8px',marginTop:'2px'}}>
        <span style={{fontSize:'27px',fontWeight:650,letterSpacing:'-.035em'}}>$300,00</span>
        <span className="chip soft">25% del proyecto</span>
      </div>
      <div className="stackbar">
        <i style={{width:'40%',background:'#634ec1'}}></i>
        <i style={{width:'25%',background:'#7a63d6'}}></i>
        <i style={{width:'20%',background:'#9179e0'}}></i>
        <i style={{width:'15%',background:'#a992ea'}}></i>
      </div>
      <div className="legend">
        <span><b style={{background:'#634ec1'}}></b>Facu 40%</span>
        <span><b style={{background:'#7a63d6'}}></b>Vos 25%</span>
        <span><b style={{background:'#9179e0'}}></b>Nico 20%</span>
        <span><b style={{background:'#a992ea'}}></b>Juli 15%</span>
      </div>
    </div>

    <div className="card tight">
      <div className="card-head" style={{paddingBottom:'2px'}}>
        <span className="label">Lo que hay que hacer</span>
      </div>
      <div className="list">
        <div className="row"><div className="txt"><div className="t1">Logo y símbolo</div><div className="t2">Con Nico y Juli</div></div></div>
        <div className="row"><div className="txt"><div className="t1">Manual de marca</div><div className="t2">Tuya</div></div></div>
        <div className="row"><div className="txt"><div className="t1">Landing</div><div className="t2">Tuya, después del manual</div></div></div>
      </div>
    </div>

    <button className="pillbtn accent" style={{height:'54px',marginTop:'14px'}}>Aceptar y entrar</button>
    <button className="pillbtn ghost-btn" style={{height:'46px',marginTop:'8px'}}>Pedir un cambio de reparto</button>

    <div className="footnote">
      <svg className="i"><use href="#i-lock-simple"/></svg>
      <span>Hasta que aceptes no podés marcar entregas. El reparto queda firmado cuando el cliente paga.</span>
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
