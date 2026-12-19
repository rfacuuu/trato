import { ChevronLeft } from "@wonder-design/icons-react";
import { useState } from "react";

import { demo } from "@/lib/demo-store";

export default function S21({ onClosed }: { onClosed?: () => void }) {
  const [confirmando, setConfirmando] = useState(false);
  return (
<section className="screen" >
  <header className="topbar">
    <button className="iconbtn plain"><ChevronLeft size={20} /></button>
    <div>
      <h2 className="ptitle">Identidad Coyuyo</h2>
      <div className="pmeta">Coyuyo Café · 4 personas</div>
    </div>
    <span className="spacer"></span>
  </header>

  <main className="main">
    <div className="hero">
      <div className="hero-top">
        <span className="chip-glass"><svg className="i"><use href="#i-seal-check"/></svg>Todo cobrado</span>
        <span className="spacer"></span>
        <button className="iconbtn"><svg className="i sm"><use href="#i-info"/></svg></button>
      </div>
      <div className="hero-mid">
        <div className="hero-label">Total repartido</div>
        <div className="hero-amount">$1.200,00</div>
        <div className="hero-sub">3 entregas · 12 partes</div>
      </div>
      <div className="stack">
        <span className="av av-a">F</span>
        <span className="av av-b">S</span>
        <span className="av av-c">N</span>
        <span className="av av-d">J</span>
      </div>
    </div>

    <div className="card" style={{marginTop:'6px'}}>
      <div className="card-head" style={{paddingBottom:'4px'}}>
        <span className="label">Entregas</span>
      </div>
      <div className="list">
        <div className="row"><div className="txt"><div className="t1">Logo y símbolo</div><div className="t2">Cerrada · cobraron los 4</div></div><span className="amt">$480,00</span></div>
        <div className="row"><div className="txt"><div className="t1">Manual de marca</div><div className="t2">Cerrada · cobraron los 4</div></div><span className="amt">$480,00</span></div>
        <div className="row"><div className="txt"><div className="t1">Landing</div><div className="t2">Cerrada · cobraron los 4</div></div><span className="amt">$240,00</span></div>
      </div>
    </div>

    <button className="pillbtn dark" style={{height:'54px',marginTop:'14px'}} onClick={() => setConfirmando(true)}>Cerrar el proyecto</button>

    <div className="footnote">
      <svg className="i"><use href="#i-lock-simple"/></svg>
      <span>Cierra las 3 entregas en el contrato de una vez. Después no se puede agregar plata ni cambiar el reparto.</span>
    </div>
  </main>

  {confirmando ? (
    <div className="backdrop" onClick={() => setConfirmando(false)}>
      <div className="sheet" onClick={(event) => event.stopPropagation()}>
        <div className="grab"></div>
        <h2>¿Cerrar el proyecto?</h2>
        <p className="sub">Cierra las 3 entregas de Identidad Coyuyo en el contrato, de una vez.</p>
        <p className="sub" style={{margin:'0 0 4px'}}>No se puede deshacer: después no se agrega plata, no se suma gente y el reparto no se cambia.</p>
        <div className="actions">
          <button className="pillbtn ghost-btn" style={{flex:'0 0 auto',padding:'0 22px'}} onClick={() => setConfirmando(false)}>Cancelar</button>
          <button className="pillbtn dark" onClick={() => { demo.cerrarProyecto(); setConfirmando(false); onClosed?.(); }}>Sí, cerrar el proyecto</button>
        </div>
      </div>
    </div>
  ) : null}
</section>

  );
}
