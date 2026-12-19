import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S20() {
  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div>
      <h2 className="ptitle">Nueva entrega</h2>
      <div className="pmeta">Identidad Coyuyo</div>
    </div>
    <span className="spacer"></span>
    <button className="iconbtn plain"><More size={20} /></button>
  </header>

  <main className="main">
    <h1 className="screen-title">Sumá una entrega</h1>
    <p className="screen-sub">Cada entrega se paga aparte y se aprueba aparte. El reparto arranca igual al del proyecto.</p>

    <div className="card">
      <div className="card-head" style={{paddingBottom:'2px'}}><span className="label">Nombre</span></div>
      <div style={{fontSize:'16px',fontWeight:600,padding:'2px 0 12px'}}>Fotografía de producto</div>
      <div className="card-head" style={{padding:'6px 0 2px',borderTop:'1px solid var(--line)'}}><span className="label">Precio</span></div>
      <div style={{display:'flex',alignItems:'baseline',gap:'8px',padding:'2px 0 0'}}>
        <span style={{fontSize:'27px',fontWeight:650,letterSpacing:'-.035em'}}>$600,00</span>
        <span style={{color:'var(--muted)',fontSize:'12.5px'}}>USDC</span>
      </div>
    </div>

    <div className="card">
      <div className="card-head" style={{paddingBottom:'6px'}}>
        <span className="label">Reparto de esta entrega</span>
        <span className="chip soft">Igual al proyecto</span>
      </div>
      <div className="list">
        <div className="row"><div className="txt"><div className="t1">Facu <span className="you">Vos</span></div><div className="t2">Admin</div></div><span style={{fontWeight:650}}>40%</span></div>
        <div className="row"><div className="txt"><div className="t1">Sofía</div><div className="t2">Colaboradora</div></div><span style={{fontWeight:650}}>25%</span></div>
        <div className="row"><div className="txt"><div className="t1">Nico</div><div className="t2">Colaborador</div></div><span style={{fontWeight:650}}>20%</span></div>
        <div className="row"><div className="txt"><div className="t1">Juli</div><div className="t2">Colaboradora</div></div><span style={{fontWeight:650}}>15%</span></div>
      </div>
      <div className="footnote" style={{margin:'10px 0 0'}}>
        <svg className="i"><use href="#i-sliders-horizontal"/></svg>
        <span>Podés ajustarlo para esta entrega hasta que el cliente paga. Después queda firmado.</span>
      </div>
    </div>

    <button className="pillbtn dark" style={{height:'54px',marginTop:'6px'}}>Crear entrega</button>

    <div className="footnote">
      <svg className="i"><use href="#i-info"/></svg>
      <span>El proyecto pasa de $1.200,00 a $1.800,00. El cliente paga esta entrega aparte y la plata entra al mismo contrato.</span>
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
