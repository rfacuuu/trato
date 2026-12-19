import { ChevronLeft, More } from "@wonder-design/icons-react";

export default function S05() {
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
    </div>
    <div className="card">
      <div className="person">
        <div className="ph">
          <span className="av av-a">F</span>
          <div className="txt"><div className="nm">Facu</div><div className="role">Admin · $480,00</div></div>
          <span className="pct">40%</span>
        </div>
        <div className="slider ro"><div className="track"></div><div className="fill" style={{width:'40%'}}></div><div className="end" style={{left:'40%'}}></div></div>
      </div>
      <div className="person me">
        <div className="ph">
          <span className="av av-b">S</span>
          <div className="txt"><div className="nm">Sofía <span className="you">Vos</span></div><div className="role">Colaboradora · $300,00</div></div>
          <span className="pct">25%</span>
        </div>
        <div className="slider ro"><div className="track"></div><div className="fill" style={{width:'25%'}}></div><div className="end" style={{left:'25%'}}></div></div>
      </div>
      <div className="person">
        <div className="ph">
          <span className="av av-c">N</span>
          <div className="txt"><div className="nm">Nico</div><div className="role">Colaborador · $240,00</div></div>
          <span className="pct">20%</span>
        </div>
        <div className="slider ro"><div className="track"></div><div className="fill" style={{width:'20%'}}></div><div className="end" style={{left:'20%'}}></div></div>
      </div>
    </div>
  </main>

  <div className="backdrop">
    <div className="sheet">
      <div className="grab"></div>
      <h2>Pedir un cambio</h2>
      <p className="sub">Le llega a Facu, el admin del proyecto.</p>
      <div className="delta">
        <div style={{flex:1}}>
          <div className="k">Tu parte</div>
          <div className="v">25%</div>
        </div>
        <svg className="i arrow"><use href="#i-arrow-up-right"/></svg>
        <div style={{flex:1,textAlign:'right'}}>
          <div className="k">Pedís</div>
          <div className="v to">30%</div>
        </div>
      </div>
      <div className="note-input">Sumé las ilustraciones del manual y el pack de stickers. Con eso creo que 30% refleja mejor lo que hice.<span className="caret">|</span></div>
      <div className="actions">
        <button className="pillbtn ghost-btn" style={{flex:'0 0 auto',padding:'0 22px'}}>Cancelar</button>
        <button className="pillbtn dark">Enviar pedido</button>
      </div>
    </div>
  </div>
</section>

  );
}
