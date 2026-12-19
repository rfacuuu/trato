export default function S01() {
  return (
<section className="screen" >
  <header className="topbar">
    <span className="brand">Trato</span>
    <span className="spacer"></span>
    <button className="avatar mono-av">FR</button>
  </header>

  <main className="main">
    <h1 className="screen-title">Proyectos</h1>
    <p className="screen-sub">Cada trabajo con su equipo, su plata y su reparto.</p>

    <div className="pcard">
      <div className="head">
        <div className="txt">
          <div className="nm">Identidad Coyuyo</div>
          <div className="who">Coyuyo Café · 4 personas</div>
        </div>
        <span className="chip ok">En curso</span>
      </div>
      <div className="fig">
        <span className="big">$480,00</span>
        <span className="of">cobrado de $1.200,00</span>
      </div>
      <div className="bar"><i style={{width:'40%'}}></i></div>
      <div className="foot">
        <span className="mini">
          <span className="av av-a">F</span><span className="av av-b">S</span><span className="av av-c">N</span><span className="av av-d">J</span>
        </span>
        <span className="spacer"></span>
        <span>3 entregas</span>
        <svg className="i sm"><use href="#i-caret-right"/></svg>
      </div>
    </div>

    <div className="pcard">
      <div className="head">
        <div className="txt">
          <div className="nm">Landing SaltaDev</div>
          <div className="who">SaltaDev · 3 personas</div>
        </div>
        <span className="chip">En escrow</span>
      </div>
      <div className="fig">
        <span className="big">$0,00</span>
        <span className="of">cobrado de $450,00</span>
      </div>
      <div className="bar"><i style={{width:'0%'}}></i></div>
      <div className="foot">
        <span className="mini">
          <span className="av av-a">F</span><span className="av av-e">M</span><span className="av av-c">T</span>
        </span>
        <span className="spacer"></span>
        <span>1 entrega</span>
        <svg className="i sm"><use href="#i-caret-right"/></svg>
      </div>
    </div>

    <div className="pcard" style={{gap:0}}>
      <div className="head">
        <div className="txt">
          <div className="nm">1 pedido de reparto</div>
          <div className="who">Sofía · Identidad Coyuyo · hace 2 h</div>
        </div>
        <span className="chip warn">Resolver</span>
      </div>
    </div>

    <div className="card-head" style={{padding:'14px 6px 0'}}>
      <span className="label">Cerrados</span>
    </div>
    <div className="pcard" style={{gap:0,boxShadow:'0 1px 2px rgba(16,17,20,.04)'}}>
      <div className="head">
        <div className="txt">
          <div className="nm">Marca Cardones</div>
          <div className="who">Cardones · cerrado el 4 dic</div>
        </div>
        <span className="chip">$800,00</span>
      </div>
    </div>

    <div className="pcard" style={{boxShadow:'none',background:'transparent',border:'1.5px dashed #d3d3da',alignItems:'center',padding:'18px'}}>
      <div style={{display:'flex',alignItems:'center',gap:'9px',color:'var(--muted)',fontSize:'14px',fontWeight:600}}>
        <svg className="i" style={{color:'var(--accent)'}}><use href="#i-plus"/></svg>
        Nuevo proyecto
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
