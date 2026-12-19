import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S02() {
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
        <span className="chip-glass"><svg className="i"><use href="#i-shield-check"/></svg>En escrow</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Total del proyecto</div>
        <div className="hero-amount">$1.200,00<span className="cur">USDC</span></div>
      </div>
      <div className="stack">
        <span className="av av-a">F</span>
        <span className="av av-b">S</span>
        <span className="av av-c">N</span>
        <span className="av av-d">J</span>
      </div>
    </div>

    <div className="card tight" style={{marginTop:'6px'}}>
      <div className="card-head">
        <span className="label">Reparto</span>
        <a className="link" href="#">Editar</a>
      </div>
      <div className="stackbar">
        <i style={{width:'40%',background:'#634ec1'}}></i>
        <i style={{width:'25%',background:'#7a63d6'}}></i>
        <i style={{width:'20%',background:'#9179e0'}}></i>
        <i style={{width:'15%',background:'#a992ea'}}></i>
      </div>
      <div className="legend">
        <span><b style={{background:'#634ec1'}}></b>Facu 40%</span>
        <span><b style={{background:'#7a63d6'}}></b>Sofía 25%</span>
        <span><b style={{background:'#9179e0'}}></b>Nico 20%</span>
        <span><b style={{background:'#a992ea'}}></b>Juli 15%</span>
      </div>
    </div>

    <div className="card" style={{marginTop:0}}>
      <div className="card-head">
        <span className="label">Cobrado</span>
        <a className="link" href="#">Historial</a>
      </div>
      <div style={{display:'flex',alignItems:'baseline',gap:'8px',marginTop:'6px'}}>
        <span style={{fontSize:'27px',fontWeight:650,letterSpacing:'-.035em'}}>40%</span>
        <span style={{color:'var(--muted)',fontSize:'12.5px'}}>$480,00 de $1.200,00</span>
      </div>
      <div className="meter-wrap">
        <div className="meter">
          <div className="fill" style={{width:'40%'}}></div>
          <div className="rest"></div>
          <div className="pin" style={{left:'40%'}}></div>
        </div>
        <div className="meter-legend">
          <span>Faltan <b>$720,00</b></span>
          <span>100%</span>
        </div>
      </div>
      <div className="row" style={{borderTop:0,padding:'10px 0 0'}}>
        <span className="t2" style={{color:'var(--muted)',fontSize:'12.5px'}}>$168,00 esperando tu OK</span>
        <span style={{flex:1}}></span>
        <svg className="i sm" style={{color:'var(--muted)'}}><use href="#i-caret-right"/></svg>
      </div>
    </div>

    <div className="card tight">
      <div className="card-head">
        <span className="label">Último movimiento</span>
        <a className="link" href="#">Ver todo</a>
      </div>
      <div className="mv">
        <span className="av av-b">S</span>
        <div className="txt">
          <div className="t1">Sofía cobró “Logo y símbolo”</div>
          <div className="t2">hoy 12:40 · claim en el contrato</div>
        </div>
        <span className="amt">$120,00</span>
      </div>
    </div>

    <div className="actions">
      <button className="round"><svg className="i"><use href="#i-user-plus"/></svg></button>
      <button className="round"><svg className="i"><use href="#i-sliders-horizontal"/></svg></button>
      <button className="pillbtn">Compartir</button>
      <button className="pillbtn dark">Cobrar<svg className="i"><use href="#i-download-simple"/></svg></button>
    </div>

    <div className="card tight" style={{marginTop:'2px'}}>
      <div className="card-head" style={{paddingBottom:'4px'}}>
        <span className="label">Entregas</span>
        <a className="link" href="#">Ver todas</a>
      </div>
      <div className="list">
        <div className="row">
          <div className="txt"><div className="t1">Logo y símbolo</div><div className="t2">Cerrada · cobraron los 4</div></div>
          <span className="amt">$480,00</span>
        </div>
        <div className="row">
          <div className="txt"><div className="t1">Manual de marca</div><div className="t2">En revisión · Sofía entregó</div></div>
          <span className="amt">$480,00</span>
        </div>
        <div className="row">
          <div className="txt"><div className="t1">Landing</div><div className="t2">En revisión · Nico entregó</div></div>
          <span className="amt">$240,00</span>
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
