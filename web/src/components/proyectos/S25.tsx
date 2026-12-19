import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S25() {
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
    <div className="card" style={{marginTop:0,border:'1px solid #f0d9b5',background:'#fffaf1'}}>
      <div style={{display:'flex',gap:'11px',alignItems:'flex-start'}}>
        <span className="circ" style={{background:'#f8ecd6',color:'#9a6206',width:'32px',height:'32px',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',flex:'none'}}>
          <svg className="i sm"><use href="#i-warning-circle"/></svg>
        </span>
        <div style={{flex:1}}>
          <div style={{fontSize:'14px',fontWeight:650,lineHeight:1.3}}>No pudimos leer el proyecto</div>
          <div className="t2" style={{marginTop:'3px'}}>Estás viendo lo último que leímos, hace 4 minutos. Los estados pueden haber cambiado.</div>
        </div>
      </div>
      <button className="pillbtn" style={{height:'40px',marginTop:'10px',fontSize:'13.5px',background:'#fff',border:'1px solid rgba(16,17,20,.16)',flex:'0 0 auto',padding:'0 18px'}}>Reintentar</button>
    </div>

    <div className="hero soft" style={{marginTop:'6px',opacity:'.55'}}>
      <div className="hero-top">
        <span className="chip-glass"><svg className="i"><use href="#i-hourglass"/></svg>Trabajando</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Tu parte</div>
        <div className="hero-amount">$300,00</div>
        <div className="hero-sub">25% del proyecto</div>
      </div>
      <div className="stack">
        <span className="av av-a">F</span>
        <span className="av av-b">S</span>
        <span className="av av-c">N</span>
        <span className="av av-d">J</span>
      </div>
    </div>

    <div className="card tight" style={{opacity:'.55'}}>
      <div className="card-head" style={{paddingBottom:'4px'}}>
        <span className="label">Tus entregas</span>
      </div>
      <div className="list">
        <div className="row"><div className="txt"><div className="t1">Logo y símbolo</div><div className="t2">Cobrada</div></div></div>
        <div className="row"><div className="txt"><div className="t1">Manual de marca</div><div className="t2">Te toca entregarlo</div></div></div>
        <div className="row"><div className="txt"><div className="t1">Landing</div><div className="t2">Sin empezar</div></div></div>
      </div>
    </div>

    <div className="footnote">
      <svg className="i"><use href="#i-info"/></svg>
      <span>Preferimos mostrarte un dato viejo y marcado antes que un número inventado. Los botones de plata quedan apagados hasta que la lectura vuelva.</span>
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
