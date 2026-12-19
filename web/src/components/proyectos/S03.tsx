import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S03() {
  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div><h2 className="ptitle">Reparto</h2></div>
    <span className="spacer"></span>
    <button className="iconbtn plain"><More size={20} /></button>
  </header>

  <main className="main">
    <h1 className="screen-title">Reparto del proyecto</h1>
    <p className="screen-sub">Arrastrá el porcentaje de cada uno. Se puede cambiar hasta que el cliente paga.</p>

    <div className="card">
      <div className="summary">
        <div className="pct-big">100%</div>
        <div className="txt">
          <div style={{fontSize:'14.5px',fontWeight:600}}>asignado</div>
          <div className="t2">$1.200,00 entre 4 personas</div>
        </div>
        <span className="chip soft">Borrador</span>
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

    <div className="card">
      <div className="person me">
        <div className="ph">
          <span className="av av-a">F</span>
          <div className="txt">
            <div className="nm">Facu <span className="you">Vos</span></div>
            <div className="role">Admin · cobra $480,00</div>
          </div>
          <span className="pct">40%</span>
        </div>
        <div className="slider">
          <div className="track"></div>
          <div className="fill" style={{width:'40%'}}></div>
          <div className="knob" style={{left:'40%'}}></div>
        </div>
      </div>
      <div className="person">
        <div className="ph">
          <span className="av av-b">S</span>
          <div className="txt">
            <div className="nm">Sofía</div>
            <div className="role">Colaboradora · cobra $300,00</div>
          </div>
          <span className="pct">25%</span>
        </div>
        <div className="slider">
          <div className="track"></div>
          <div className="fill" style={{width:'25%'}}></div>
          <div className="knob" style={{left:'25%'}}></div>
        </div>
      </div>
      <div className="person">
        <div className="ph">
          <span className="av av-c">N</span>
          <div className="txt">
            <div className="nm">Nico</div>
            <div className="role">Colaborador · cobra $240,00</div>
          </div>
          <span className="pct">20%</span>
        </div>
        <div className="slider">
          <div className="track"></div>
          <div className="fill" style={{width:'20%'}}></div>
          <div className="knob" style={{left:'20%'}}></div>
        </div>
      </div>
      <div className="person">
        <div className="ph">
          <span className="av av-d">J</span>
          <div className="txt">
            <div className="nm">Juli</div>
            <div className="role">Colaboradora · cobra $180,00</div>
          </div>
          <span className="pct">15%</span>
        </div>
        <div className="slider">
          <div className="track"></div>
          <div className="fill" style={{width:'15%'}}></div>
          <div className="knob" style={{left:'15%'}}></div>
        </div>
      </div>
      <div className="total-row">
        <svg className="i sm" style={{color:'var(--accent)'}}><use href="#i-check-circle"/></svg>
        <span className="t">100% asignado</span>
        <span className="spacer"></span>
        <span className="mono">4 personas</span>
      </div>
    </div>

    <button className="pillbtn accent" style={{marginTop:'2px'}}>Guardar reparto</button>
    <div className="footnote">
      <svg className="i"><use href="#i-lock-simple"/></svg>
      <span>El reparto queda firmado en el contrato. Cuando el cliente paga ya no se puede reescribir: para cambiarlo hay que abrir una entrega nueva.</span>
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
