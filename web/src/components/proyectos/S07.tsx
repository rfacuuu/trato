export default function S07() {
  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><svg className="i"><use href="#i-x"/></svg></button>
    <div><h2 className="ptitle">Nuevo proyecto</h2></div>
    <span className="spacer"></span>
    <span className="chip">Borrador</span>
  </header>

  <main className="main">
    <h1 className="screen-title">Armá el equipo y el reparto</h1>
    <p className="screen-sub">Quien se suma ve su parte y la del resto desde el día uno, antes de que haya plata.</p>

    <div className="field">
      <span className="label">Nombre</span>
      <div className="input">Identidad Coyuyo</div>
    </div>

    <div className="field">
      <span className="label">Monto total</span>
      <div className="input big">1.200,00<span className="cur">USDC</span></div>
    </div>

    <div className="card">
      <div className="card-head" style={{paddingBottom:'6px'}}>
        <span className="label">Equipo</span>
        <a className="link" href="#">Partes iguales</a>
      </div>
      <div className="person me">
        <div className="ph">
          <span className="av av-a">F</span>
          <div className="txt"><div className="nm">Facu <span className="you">Vos</span></div><div className="role">Admin</div></div>
          <span className="pct">40%</span>
        </div>
        <div className="slider"><div className="track"></div><div className="fill" style={{width:'40%'}}></div><div className="knob" style={{left:'40%'}}></div></div>
      </div>
      <div className="person">
        <div className="ph">
          <span className="av av-b">S</span>
          <div className="txt"><div className="nm">Sofía</div><div className="role">Colaboradora</div></div>
          <span className="pct">25%</span>
        </div>
        <div className="slider"><div className="track"></div><div className="fill" style={{width:'25%'}}></div><div className="knob" style={{left:'25%'}}></div></div>
      </div>
      <div className="person">
        <div className="ph">
          <span className="av av-c">N</span>
          <div className="txt"><div className="nm">Nico</div><div className="role">Colaborador</div></div>
          <span className="pct">20%</span>
        </div>
        <div className="slider"><div className="track"></div><div className="fill" style={{width:'20%'}}></div><div className="knob" style={{left:'20%'}}></div></div>
      </div>
      <div className="person">
        <div className="ph">
          <span className="av av-d">J</span>
          <div className="txt"><div className="nm">Juli</div><div className="role">Colaboradora</div></div>
          <span className="pct">15%</span>
        </div>
        <div className="slider"><div className="track"></div><div className="fill" style={{width:'15%'}}></div><div className="knob" style={{left:'15%'}}></div></div>
      </div>
      <div className="invite-row">
        <span className="circ"><svg className="i sm"><use href="#i-link-simple"/></svg></span>
        <div style={{flex:1}}>
          <div>Invitar con un link</div>
          <div className="t2">Entra, ve el reparto y acepta su parte</div>
        </div>
        <svg className="i sm"><use href="#i-caret-right"/></svg>
      </div>
      <div className="total-row">
        <svg className="i sm" style={{color:'var(--accent)'}}><use href="#i-check-circle"/></svg>
        <span className="t">100% asignado</span>
        <span className="spacer"></span>
        <span className="mono">$1.200,00</span>
      </div>
    </div>

    <div className="prev">
      <div className="prev-top">
        <span className="label">Vista previa</span>
        <span className="pmeta">así lo ve el equipo</span>
      </div>
      <div className="prev-hero">
        <div className="hero-label">Total del proyecto</div>
        <div className="prev-amount">$1.200,00<span className="cur">USDC</span></div>
        <div className="stack sm">
          <span className="av av-a">F</span><span className="av av-b">S</span><span className="av av-c">N</span><span className="av av-d">J</span>
        </div>
      </div>
    </div>

    <button className="pillbtn accent" style={{marginTop:'2px'}}>Crear proyecto</button>
    <div className="footnote">
      <svg className="i"><use href="#i-lock-simple"/></svg>
      <span>El reparto queda firmado en el contrato. Se puede cambiar hasta que el cliente paga.</span>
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
