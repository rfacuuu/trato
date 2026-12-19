"use client";

/** Invitaciones al reparto: el que arma el trato no pega direcciones, cada persona pone la suya. */

import { sesion } from "@/lib/accounts";

const PROXY = process.env.NEXT_PUBLIC_GATEWAY_PROXY ?? "";
const base = () => PROXY.replace(/\/+$/, "");

export type Invitacion = {
  id: string;
  trabajo: string;
  precio: string;
  moneda: string;
  creador: string;
  persona: { nombre: string; pct: number };
  direccion: string | null;
  estado: "pendiente" | "cargada" | "aprobada";
  url?: string;
};

function token(): string {
  const actual = sesion();
  if (!actual) throw new Error("Se cerró la sesión. Volvé a entrar.");
  return actual.token;
}

export async function crearInvitacion(datos: {
  trabajo: string;
  precio: string;
  moneda: string;
  creador: string;
  persona: { nombre: string; pct: number };
}): Promise<Invitacion> {
  const r = await fetch(`${base()}/invite`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token()}` },
    body: JSON.stringify(datos),
  });
  const cuerpo = (await r.json().catch(() => ({}))) as Invitacion & { error?: { message?: string } };
  if (!r.ok || !cuerpo.id) throw new Error(cuerpo.error?.message ?? "No pude crear la invitación.");
  return cuerpo;
}

export async function leerInvitacion(id: string): Promise<Invitacion | null> {
  const r = await fetch(`${base()}/invite?id=${encodeURIComponent(id)}`);
  if (!r.ok) return null;
  return (await r.json().catch(() => null)) as Invitacion | null;
}

export async function cargarDireccion(id: string, direccion: string): Promise<Invitacion> {
  const r = await fetch(`${base()}/invite/address`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, direccion }),
  });
  const cuerpo = (await r.json().catch(() => ({}))) as Invitacion & { error?: { message?: string } };
  if (!r.ok) throw new Error(cuerpo.error?.message ?? "No pude guardar la dirección.");
  return cuerpo;
}

export async function aprobarInvitacion(id: string, aprobada = true): Promise<Invitacion> {
  const r = await fetch(`${base()}/invite/approve`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token()}` },
    body: JSON.stringify({ id, aprobada }),
  });
  const cuerpo = (await r.json().catch(() => ({}))) as Invitacion & { error?: { message?: string } };
  if (!r.ok) throw new Error(cuerpo.error?.message ?? "No pude aprobarla.");
  return cuerpo;
}

export async function actualizarInvitacion(
  id: string,
  datos: { nombre?: string; pct?: number; trabajo?: string; precio?: string },
): Promise<Invitacion> {
  const r = await fetch(`${base()}/invite/update`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token()}` },
    body: JSON.stringify({ id, ...datos }),
  });
  const cuerpo = (await r.json().catch(() => ({}))) as Invitacion & { error?: { message?: string } };
  if (!r.ok) throw new Error(cuerpo.error?.message ?? "No pude actualizar la invitación.");
  return cuerpo;
}

export async function anularInvitacion(id: string): Promise<void> {
  const r = await fetch(`${base()}/invite/void`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token()}` },
    body: JSON.stringify({ id }),
  });
  if (!r.ok) {
    const cuerpo = (await r.json().catch(() => ({}))) as { error?: { message?: string } };
    throw new Error(cuerpo.error?.message ?? "No pude anular el link.");
  }
}

export async function estadosInvitaciones(ids: string[]): Promise<Invitacion[]> {
  if (!ids.length) return [];
  const r = await fetch(`${base()}/invites?ids=${encodeURIComponent(ids.join(","))}`, {
    headers: { Authorization: `Bearer ${token()}` },
  });
  if (!r.ok) return [];
  const cuerpo = (await r.json().catch(() => ({}))) as { invitaciones?: Invitacion[] };
  return cuerpo.invitaciones ?? [];
}

export function linkWhatsapp(link: string, nombre: string, trabajo: string, pct: number): string {
  const texto = `Hola ${nombre}, te sumé al reparto de "${trabajo}" (${pct}%). Entrá a este link y poné tu dirección de Stellar: ${link}`;
  return `https://wa.me/?text=${encodeURIComponent(texto)}`;
}
