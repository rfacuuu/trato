import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S11() {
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
    <div className="hero soft">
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
    <div className="card" style={{marginTop:'6px'}}>
      <div className="list">
        <div className="row">
          <div className="txt"><div className="t1">Logo y símbolo</div><div className="t2">Cobrada</div></div>
          <svg className="i sm" style={{color:'var(--muted)'}}><use href="#i-check-circle"/></svg>
        </div>
        <div className="row">
          <div className="txt"><div className="t1">Manual de marca</div><div className="t2">Te toca entregarlo</div></div>
        </div>
      </div>
    </div>
  </main>

  <div className="backdrop">
    <div className="sheet">
      <div className="grab"></div>
      <h2>Marcar entrega</h2>
      <p className="sub">Manual de marca · tu parte queda en $120,00</p>
      <div className="note-input">Manual de 24 páginas y los assets en el Drive del proyecto.<span className="caret">|</span></div>
      <div className="invite-row" style={{borderTop:0,padding:'2px 0 6px'}}>
        <span className="circ"><svg className="i sm"><use href="#i-link-simple"/></svg></span>
        <div style={{flex:1}}>
          <div>Agregar un link</div>
          <div className="t2">Drive, Figma, lo que sea</div>
        </div>
        <svg className="i sm"><use href="#i-caret-right"/></svg>
      </div>
      <p className="sub" style={{margin:'0 0 4px'}}>Facu la revisa. Hasta que la apruebe, tu parte no se libera.</p>
      <div className="actions">
        <button className="pillbtn ghost-btn" style={{flex:'0 0 auto',padding:'0 22px'}}>Cancelar</button>
        <button className="pillbtn dark">Marcar como entregada</button>
      </div>
    </div>
  </div>
</section>

  );
}
