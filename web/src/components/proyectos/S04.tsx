import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S04() {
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
    <p className="screen-sub">Facu te sumó a Identidad Coyuyo. Así se reparte la plata.</p>

    <div style={{padding:'0 6px'}}>
      <span className="chip lock"><svg className="i"><use href="#i-lock-simple"/></svg>Solo el admin lo puede cambiar</span>
    </div>

    <div className="card">
      <div className="summary">
        <div className="pct-big">25%</div>
        <div className="txt">
          <div style={{fontSize:'14.5px',fontWeight:600}}>es tu parte</div>
          <div className="t2">$300,00 de $1.200,00</div>
        </div>
        <span className="chip ok">Firmado</span>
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

    <div className="card">
      <div className="person">
        <div className="ph">
          <span className="av av-a">F</span>
          <div className="txt">
            <div className="nm">Facu</div>
            <div className="role">Admin · $480,00</div>
          </div>
          <span className="pct">40%</span>
        </div>
        <div className="slider ro">
          <div className="track"></div>
          <div className="fill" style={{width:'40%'}}></div>
          <div className="end" style={{left:'40%'}}></div>
        </div>
      </div>
      <div className="person me">
        <div className="ph">
          <span className="av av-b">S</span>
          <div className="txt">
            <div className="nm">Sofía <span className="you">Vos</span></div>
            <div className="role">Colaboradora · $300,00</div>
          </div>
          <span className="pct">25%</span>
        </div>
        <div className="slider ro">
          <div className="track"></div>
          <div className="fill" style={{width:'25%'}}></div>
          <div className="end" style={{left:'25%'}}></div>
        </div>
      </div>
      <div className="person">
        <div className="ph">
          <span className="av av-c">N</span>
          <div className="txt">
            <div className="nm">Nico</div>
            <div className="role">Colaborador · $240,00</div>
          </div>
          <span className="pct">20%</span>
        </div>
        <div className="slider ro">
          <div className="track"></div>
          <div className="fill" style={{width:'20%'}}></div>
          <div className="end" style={{left:'20%'}}></div>
        </div>
      </div>
      <div className="person">
        <div className="ph">
          <span className="av av-d">J</span>
          <div className="txt">
            <div className="nm">Juli</div>
            <div className="role">Colaboradora · $180,00</div>
          </div>
          <span className="pct">15%</span>
        </div>
        <div className="slider ro">
          <div className="track"></div>
          <div className="fill" style={{width:'15%'}}></div>
          <div className="end" style={{left:'15%'}}></div>
        </div>
      </div>
      <div className="total-row">
        <svg className="i sm" style={{color:'var(--accent)'}}><use href="#i-seal-check"/></svg>
        <span className="t">100% asignado y firmado</span>
        <span className="spacer"></span>
        <span className="mono">4 personas</span>
      </div>
    </div>

    <button className="pillbtn" style={{marginTop:'2px'}}><svg className="i"><use href="#i-pencil-simple"/></svg>Pedir un cambio</button>
    <div className="footnote">
      <svg className="i"><use href="#i-info"/></svg>
      <span>Si ves un reparto mal, pedile al admin que lo ajuste. Te llega la respuesta acá y queda en el historial del proyecto.</span>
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
