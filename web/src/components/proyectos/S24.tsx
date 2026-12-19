import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S24() {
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
    <div className="hero">
      <div className="hero-top">
        <span className="chip-glass"><svg className="i"><use href="#i-seal-check"/></svg>Aprobado</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Listo para cobrar</div>
        <div className="hero-amount">$120,00</div>
        <div className="hero-sub">Manual de marca</div>
      </div>
      <div className="stack">
        <span className="av av-a">F</span>
        <span className="av av-b">S</span>
        <span className="av av-c">N</span>
        <span className="av av-d">J</span>
      </div>
    </div>

    <button className="pillbtn accent" style={{height:'56px',marginTop:'48px'}}>Cobrar $120,00<svg className="i"><use href="#i-download-simple"/></svg></button>
  </main>

  <div className="backdrop">
    <div className="sheet">
      <div className="grab"></div>
      <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'2px'}}>
        <span className="circ" style={{background:'#fdeceb',color:'#b3261e',width:'34px',height:'34px',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center'}}>
          <svg className="i sm"><use href="#i-warning-circle"/></svg>
        </span>
        <h2 style={{margin:0}}>No pudimos cobrar</h2>
      </div>
      <p className="sub" style={{marginTop:'8px'}}>El contrato contestó que esta parte ya está cobrada. Puede que la plata haya entrado y esta pantalla quedó vieja.</p>
      <div className="why" style={{background:'#f6f6f8',borderRadius:'16px',padding:'11px 13px',fontSize:'12.5px',lineHeight:1.5}}>
        <b style={{fontWeight:650}}>Ya cobraste esta parte</b><br/>
        error 8 · AlreadyClaimed · no se movió nada más
      </div>
      <div className="actions" style={{marginTop:'14px'}}>
        <button className="pillbtn ghost-btn" style={{flex:'0 0 auto',padding:'0 22px'}}>Actualizar</button>
        <button className="pillbtn dark">Reintentar</button>
      </div>
      <div className="footnote" style={{margin:'12px 0 0'}}>
        <svg className="i"><use href="#i-info"/></svg>
        <span>Si vuelve a fallar, mandale el código 8 a soporte: con eso se ve en el explorador qué pasó.</span>
      </div>
    </div>
  </div>
</section>

  );
}
