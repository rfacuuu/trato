export default function S08() {
  return (
<section className="screen" >
  <header className="topbar">
    <span className="brand">Trato</span>
    <span className="spacer"></span>
    <button className="avatar mono-av">FR</button>
  </header>

  <main className="main">
    <div className="blocks">
      <button className="block">
        <span className="block-title">Enviar</span>
        <span className="art">
          <span className="art-row">
            <span className="coin"><svg className="i" style={{width:'30px',height:'30px',color:'var(--accent)'}}><use href="#i-paper-plane-tilt"/></svg></span>
            <span className="bar"><i className="a"></i><i className="b"></i></span>
          </span>
        </span>
      </button>
      <button className="block">
        <span className="block-title">Recibir</span>
        <span className="art">
          <span className="art-row">
            <span className="coin"><svg className="i" style={{width:'30px',height:'30px',color:'var(--accent)'}}><use href="#i-download-simple"/></svg></span>
            <span className="tick"><svg className="i"><use href="#i-check"/></svg></span>
          </span>
        </span>
      </button>
    </div>

    <div className="card-head" style={{padding:'14px 6px 0'}}>
      <span className="label">Tus proyectos</span>
      <a className="link" href="#">Ver todos</a>
    </div>
    <div className="strip">
      <div className="mini-card">
        <div className="mini-top">
          <span className="mini-av"><span className="av av-a">F</span><span className="av av-b">S</span><span className="av av-c">N</span><span className="av av-d">J</span></span>
          <span className="chip ok">40%</span>
        </div>
        <div className="mini-nm">Identidad Coyuyo</div>
        <div className="mini-amt">$480,00 <span>de $1.200,00</span></div>
        <div className="bar"><i style={{width:'40%'}}></i></div>
      </div>
      <div className="mini-card">
        <div className="mini-top">
          <span className="mini-av"><span className="av av-a">F</span><span className="av av-e">M</span><span className="av av-c">T</span></span>
          <span className="chip">0%</span>
        </div>
        <div className="mini-nm">Landing SaltaDev</div>
        <div className="mini-amt">$0,00 <span>de $450,00</span></div>
        <div className="bar"><i style={{width:'0%'}}></i></div>
      </div>
    </div>
  </main>

  <nav className="tabbar four">
    <button className="tab on"><svg className="i"><use href="#i-house"/></svg><span>Inicio</span></button>
    <button className="tab"><svg className="i"><use href="#i-paper-plane-tilt"/></svg><span>Enviar</span></button>
    <button className="tab"><svg className="i"><use href="#i-download-simple"/></svg><span>Recibir</span></button>
    <button className="tab"><svg className="i"><use href="#i-robot"/></svg><span>Agente</span></button>
  </nav>
</section>

  );
}
