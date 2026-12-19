"use client";

/**
 * Estado de la demo. Vive en localStorage: lo que el usuario crea, cambia o rechaza se ve en
 * todas las pantallas y sobrevive a un refresh. No toca la cadena ni mueve plata.
 */

import { useSyncExternalStore } from "react";

export type Persona = { nombre: string; inicial: string; rol: string; pct: number };

export type Proyecto = {
  id: string;
  nombre: string;
  cliente: string;
  total: number;
  cobrado: number;
  estado: "en-curso" | "en-escrow" | "cerrado";
  personas: Persona[];
};

export type Movimiento = { titulo: string; sub: string; monto: number };

export type Rechazo = { motivo: string; detalle: string };

export type State = {
  proyectos: Proyecto[];
  historial: Movimiento[];
  rechazo: Rechazo | null;
  entregaPagada: boolean;
  evidencia: { titulo: string; link: string } | null;
};

const KEY = "trato.demo.v3";

/* Un proyecto donde el usuario es colaborador: la lista de Proyectos se parte en "Tengo que
   entregar" (colaborador que debe una entrega) y "Administro los pagos" (admin del trato), y sin
   un caso así la primera sección no tendría nada que mostrar. */
const COLABORA: Proyecto = {
  id: "menu-ilustrado",
  nombre: "Menú ilustrado",
  cliente: "Coyuyo Café · 2 personas",
  total: 300,
  cobrado: 0,
  estado: "en-curso",
  personas: [
    { nombre: "Sofía", inicial: "S", rol: "Admin", pct: 60 },
    { nombre: "Facu", inicial: "F", rol: "Colaborador", pct: 40 },
  ],
};

const SEMILLA: State = {
  proyectos: [
    {
      id: "coyuyo",
      nombre: "Identidad Coyuyo",
      cliente: "Coyuyo Café · 4 personas",
      total: 1200,
      cobrado: 480,
      estado: "en-curso",
      personas: [
        { nombre: "Facu", inicial: "F", rol: "Admin", pct: 40 },
        { nombre: "Sofía", inicial: "S", rol: "Colaboradora", pct: 25 },
        { nombre: "Nico", inicial: "N", rol: "Colaborador", pct: 20 },
        { nombre: "Juli", inicial: "J", rol: "Colaboradora", pct: 15 },
      ],
    },
    {
      id: "saltadev",
      nombre: "Landing SaltaDev",
      cliente: "SaltaDev · 3 personas",
      total: 450,
      cobrado: 0,
      estado: "en-escrow",
      personas: [
        { nombre: "Facu", inicial: "F", rol: "Admin", pct: 50 },
        { nombre: "Marco", inicial: "M", rol: "Colaborador", pct: 30 },
        { nombre: "Tomás", inicial: "T", rol: "Colaborador", pct: 20 },
      ],
    },
    COLABORA,
    {
      id: "cardones",
      nombre: "Marca Cardones",
      cliente: "Cardones · cerrado el 4 dic",
      total: 800,
      cobrado: 800,
      estado: "cerrado",
      personas: [
        { nombre: "Facu", inicial: "F", rol: "Admin", pct: 60 },
        { nombre: "Sofía", inicial: "S", rol: "Colaboradora", pct: 40 },
      ],
    },
  ],
  historial: [
    { titulo: "Logo y símbolo", sub: "Identidad Coyuyo · Cobrada", monto: 480 },
    { titulo: "Manual de marca", sub: "Identidad Coyuyo · En revisión", monto: 480 },
    { titulo: "Landing", sub: "Identidad Coyuyo · En revisión", monto: 240 },
  ],
  rechazo: null,
  entregaPagada: true,
  evidencia: {
    titulo: "Manual de marca · Sofía",
    link: "https://drive.google.com/drive/folders/manual-de-marca",
  },
};

export function soyColaborador(proyecto: Proyecto): boolean {
  const yo = proyecto.personas.find((persona) => persona.nombre === "Facu");
  return !!yo && /colaborador/i.test(yo.rol);
}

/* Los estados viejos en localStorage no traen el proyecto de colaborador: se agrega una vez y
   lo que el usuario ya tenía queda como está. */
function migrar(estado: State): State {
  if (estado.proyectos.some((proyecto) => proyecto.id === COLABORA.id)) return estado;
  if (estado.proyectos.some(soyColaborador)) return estado;
  return { ...estado, proyectos: [...estado.proyectos, JSON.parse(JSON.stringify(COLABORA)) as Proyecto] };
}

let state: State | null = null;
const subs = new Set<() => void>();

function clone(value: State): State {
  return JSON.parse(JSON.stringify(value)) as State;
}

function read(): State {
  if (typeof window === "undefined") return clone(SEMILLA);
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return clone(SEMILLA);
    const parsed = JSON.parse(raw) as State;
    if (!parsed || !Array.isArray(parsed.proyectos)) return clone(SEMILLA);
    return migrar({ ...clone(SEMILLA), ...parsed });
  } catch {
    return clone(SEMILLA);
  }
}

function current(): State {
  if (!state) state = read();
  return state;
}

function commit(next: State) {
  state = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* modo privado: la demo sigue en memoria */
    }
  }
  subs.forEach((notify) => notify());
}

export function useDemo(): State {
  return useSyncExternalStore(
    (notify) => {
      subs.add(notify);
      return () => subs.delete(notify);
    },
    current,
    () => SEMILLA,
  );
}

export const demo = {
  proyectos: () => current().proyectos,
  proyecto: (id = "coyuyo") => current().proyectos.find((p) => p.id === id) ?? current().proyectos[0],
  historial: () => current().historial,
  rechazo: () => current().rechazo,
  entregaPagada: () => current().entregaPagada,
  evidencia: () => current().evidencia,

  crearProyecto(input: { nombre: string; cliente: string; total: number; personas: Persona[] }) {
    const id = `p-${Date.now()}`;
    commit({
      ...current(),
      proyectos: [
        {
          id,
          nombre: input.nombre,
          cliente: input.cliente || `${input.personas.length} personas`,
          total: input.total,
          cobrado: 0,
          estado: "en-escrow",
          personas: input.personas,
        },
        ...current().proyectos,
      ],
    });
    return id;
  },

  guardarReparto(pcts: number[]) {
    const [primero, ...resto] = current().proyectos;
    if (!primero) return;
    const personas = primero.personas.map((persona, index) => ({ ...persona, pct: pcts[index] ?? persona.pct }));
    commit({
      ...current(),
      proyectos: current().proyectos.map((proyecto) =>
        proyecto.id === primero.id ? { ...proyecto, personas } : proyecto,
      ),
    });
  },

  rechazar(motivo: string, detalle: string) {
    commit({ ...current(), rechazo: { motivo, detalle } });
  },

  cerrarProyecto(id = "coyuyo") {
    commit({
      ...current(),
      proyectos: current().proyectos.map((proyecto) =>
        proyecto.id === id ? { ...proyecto, estado: "cerrado", cobrado: proyecto.total } : proyecto,
      ),
    });
  },

  marcarEntregada() {
    commit({ ...current(), entregaPagada: true });
  },

  reiniciar() {
    commit(clone(SEMILLA));
  },
};

export function plata(n: number): string {
  return "$" + n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* Los montos que son precio o pago del trato se dicen en USDC, con el nombre de la moneda:
   la app cobra y paga en USDC y no hay que adivinarlo por el símbolo. */
export function plataUSDC(n: number): string {
  return n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " USDC";
}
