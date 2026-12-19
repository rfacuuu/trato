import { plata, soyColaborador, useDemo, type Proyecto } from "@/lib/demo-store";

const AV = ["av-a", "av-b", "av-c", "av-d", "av-e"];

function Avatares({ proyecto }: { proyecto: Proyecto }) {
  return (
    <span className="mini">
      {proyecto.personas.map((persona, index) => (
        <span className={"av " + AV[index % AV.length]} key={persona.nombre}>
          {persona.inicial}
        </span>
      ))}
    </span>
  );
}

export default function S01() {
  const { proyectos } = useDemo();
  const abiertos = proyectos.filter((proyecto) => proyecto.estado !== "cerrado");
  const cerrados = proyectos.filter((proyecto) => proyecto.estado === "cerrado");
  // Cada proyecto cae en un solo bloque, según el rol del usuario: colaborador que debe una
  // entrega, o admin que maneja los pagos. Nunca en los dos.
  const entregar = abiertos.filter((proyecto) => soyColaborador(proyecto));
  const administro = abiertos.filter((proyecto) => !soyColaborador(proyecto));

  function tarjeta(proyecto: Proyecto) {
    return (
      <div className="pcard" key={proyecto.id} role="button" tabIndex={0} data-go={soyColaborador(proyecto) ? "colab" : "adminProyecto"} aria-label={"Abrir " + proyecto.nombre}>
        <div className="head">
          <div className="txt">
            <div className="nm">{proyecto.nombre}</div>
            <div className="who">{proyecto.cliente}</div>
          </div>
          <span className={proyecto.estado === "en-curso" ? "chip ok" : "chip"}>
            {proyecto.estado === "en-curso" ? "En curso" : "En escrow"}
          </span>
        </div>
        <div className="fig">
          <span className="big">{plata(proyecto.cobrado)}</span>
          <span className="of">cobrado de {plata(proyecto.total)}</span>
        </div>
        <div className="bar"><i style={{ width: `${Math.round((proyecto.cobrado / proyecto.total) * 100)}%` }}></i></div>
        <div className="foot">
          <Avatares proyecto={proyecto} />
          <span className="spacer"></span>
          <span>{proyecto.personas.length} personas</span>
          <svg className="i sm"><use href="#i-caret-right"/></svg>
        </div>
      </div>
    );
  }

  return (
<section className="screen" >

  <main className="main">
    <h1 className="screen-title">Proyectos</h1>

    {abiertos.length === 0 ? (
      <div className="pcard" style={{alignItems:"center",padding:"26px 18px",textAlign:"center"}}>
        <div className="nm">Todavía no tenés proyectos</div>
      </div>
    ) : null}

    {entregar.length > 0 ? (
      <>
        <div className="card-head" style={{padding:'2px 0 0'}}>
          <span className="label en-gradiente">Tengo que entregar</span>
        </div>
        {entregar.map(tarjeta)}
      </>
    ) : null}

    {administro.length > 0 ? (
      <>
        <div className="card-head" style={{padding:'10px 0 0'}}>
          <span className={"label" + (entregar.length === 0 ? " en-gradiente" : "")}>Administro los pagos</span>
        </div>
        {administro.map(tarjeta)}
      </>
    ) : null}

    <div className="pcard" style={{gap:0}} role="button" tabIndex={0} data-go="adminRevision" aria-label="Revisar las 2 entregas esperando tu OK">
      <div className="head">
        <div className="txt">
          <div className="nm">2 entregas esperando tu OK</div>
          <div className="who">Sofía y Nico · Identidad Coyuyo</div>
        </div>
        <span className="chip warn">Revisar</span>
        <svg className="i sm go"><use href="#i-caret-right"/></svg>
      </div>
    </div>

    <div className="pcard" style={{gap:0}} role="button" tabIndex={0} data-go="pedidos" aria-label="Resolver el pedido de reparto">
      <div className="head">
        <div className="txt">
          <div className="nm">1 pedido de reparto</div>
          <div className="who">Sofía · Identidad Coyuyo · hace 2 h</div>
        </div>
        <span className="chip warn">Resolver</span>
        <svg className="i sm go"><use href="#i-caret-right"/></svg>
      </div>
    </div>

    {cerrados.length > 0 ? (
      <>
        <div className="card-head" style={{padding:'10px 0 0'}}>
          <span className="label">Cerrados</span>
        </div>
        {cerrados.map((proyecto) => (
          <div className="pcard" key={proyecto.id} style={{gap:0,boxShadow:'0 1px 2px rgba(16,17,20,.04)'}} role="button" tabIndex={0} data-go="adminProyecto" aria-label={"Abrir " + proyecto.nombre}>
            <div className="head">
              <div className="txt">
                <div className="nm">{proyecto.nombre}</div>
                <div className="who">{proyecto.cliente}</div>
              </div>
              <span className="chip">{plata(proyecto.total)}</span>
              <svg className="i sm go"><use href="#i-caret-right"/></svg>
            </div>
          </div>
        ))}
      </>
    ) : null}

    <div className="pcard" role="button" tabIndex={0} data-go="crear" aria-label="Crear un proyecto nuevo" style={{boxShadow:'none',background:'transparent',border:'1.5px dashed #d3d3da',alignItems:'center',padding:'18px'}}>
      <div style={{display:'flex',alignItems:'center',gap:'9px',color:'var(--muted)',fontSize:'14px',fontWeight:600}}>
        <svg className="i" style={{color:'var(--accent)'}}><use href="#i-plus"/></svg>
        Nuevo proyecto
      </div>
    </div>
  </main>
</section>

  );
}
