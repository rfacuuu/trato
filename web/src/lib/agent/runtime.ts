"use client";

/**
 * El agente de Trato, corriendo en el chat de la app.
 *
 * Es el mismo ciclo que el CLI de OpenClaw hace con el skill y el MCP server de openclaw/: el modelo
 * elige una herramienta, la herramienta corre contra el contrato, el resultado vuelve al modelo, y
 * recién cuando termina el agente le habla a la persona. Acá las herramientas son las de
 * lib/agent/tools.ts y el modelo entra por el proxy del Worker, así que el sitio sigue siendo estático.
 */

import { TOKEN_SYMBOL } from "@/lib/trato";
import { estadoEntrega, ejecutarHerramienta, estadoVacio, type Borrador, type EstadoAgente } from "@/lib/agent/tools";
import { programaBorrador, programaCharla, programaEntrega } from "@/lib/agent/program";
import { sistema } from "@/lib/agent/prompt";

const PROXY = process.env.NEXT_PUBLIC_GATEWAY_PROXY ?? "";
const MAX_PASOS = 7;

export type Paso = { label: string; detail?: string; state: "run" | "ok" | "fail" };
export type Mensaje = { role: "user" | "assistant"; content: string };
export type Salida = { error?: string; hablado: string; entrega?: number };

type Opciones = { onPaso: (paso: Paso) => void; onPrograma: (programa: string) => void };

type Accion = { tool?: string; args?: Record<string, unknown>; say?: string };

/** Las cuentas del borrador, para que la entrega se lea con nombres y no con direcciones. */
function nombresPorCuenta(borrador: Borrador | null): Record<string, string> {
  const mapa: Record<string, string> = {};
  for (const parte of borrador?.partes ?? []) {
    if (parte.cuenta) mapa[parte.cuenta] = parte.nombre;
  }
  return mapa;
}

export function hayModelo(): boolean {
  return Boolean(PROXY);
}

async function pensar(
  mensajes: Array<{ role: string; content: string }>,
  reintento = true,
): Promise<string> {
  if (!PROXY) throw new Error("sin modelo conectado");
  const respuesta = await fetch(`${PROXY.replace(/\/+$/, "")}/nexus/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // 2000 es el tope del proxy. El modelo piensa antes de contestar y ese razonamiento gasta
    // tokens: si se queda sin presupuesto la respuesta vuelve vacía, y ahí se reintenta una vez.
    body: JSON.stringify({ model: "auto", temperature: 0.2, max_tokens: 2000, messages: mensajes }),
  });
  if (!respuesta.ok) {
    const detalle = await respuesta.text();
    throw new Error(`el modelo respondió ${respuesta.status}: ${detalle.slice(0, 160)}`);
  }
  const cuerpo = (await respuesta.json()) as {
    choices?: Array<{ finish_reason?: string; message?: { content?: string | null } }>;
  };
  const eleccion = cuerpo.choices?.[0];
  const contenido = String(eleccion?.message?.content ?? "").trim();
  if (!contenido && eleccion?.finish_reason === "length" && reintento) {
    return pensar(
      [...mensajes, { role: "user", content: "Contestá solo el objeto JSON, sin explicar nada." }],
      false,
    );
  }
  return contenido;
}

function leerAccion(texto: string): Accion | null {
  const limpio = texto.replace(/```(?:json)?/gi, "").trim();
  const desde = limpio.indexOf("{");
  const hasta = limpio.lastIndexOf("}");
  if (desde < 0 || hasta <= desde) return null;
  try {
    const crudo = JSON.parse(limpio.slice(desde, hasta + 1)) as Record<string, unknown>;
    const tool = typeof crudo.tool === "string" ? crudo.tool : undefined;
    const say = typeof crudo.say === "string" ? crudo.say : undefined;
    const args = crudo.args && typeof crudo.args === "object" ? (crudo.args as Record<string, unknown>) : {};
    if (tool) return { tool, args };
    if (say) return { say };
    return null;
  } catch {
    return null;
  }
}

function etiqueta(nombre: string, args: Record<string, unknown>, estado: EstadoAgente): { label: string; detail?: string } {
  switch (nombre) {
    case "mi_cuenta":
      return { label: "Mirando tu cuenta" };
    case "leer_contrato":
      return { label: "Leyendo el contrato" };
    case "armar_borrador": {
      const partes = estado.borrador?.partes ?? [];
      const reparto = partes.map((parte) => `${parte.pct}%`).join(" / ");
      const precio = estado.borrador ? `${estado.borrador.precio_usdc} ${TOKEN_SYMBOL}` : String(args.precio_usdc ?? "");
      return { label: "Armando el reparto", detail: [precio, reparto].filter(Boolean).join(" · ") };
    }
    case "recordar_cuenta":
      return { label: `Guardando la cuenta de ${String(args.nombre ?? "una persona")}` };
    case "crear_entrega":
      return { label: "Creando la entrega en el contrato", detail: "firma tu cuenta" };
    case "estado_entrega":
      return { label: `Leyendo la entrega #${String(args.id ?? "")}` };
    default:
      return { label: nombre };
  }
}

/**
 * El estado de la charla vive mientras la pestaña está abierta: el borrador que el agente armó en un
 * turno es el que crea en el siguiente, sin volver a preguntar lo que ya sabe.
 */
let conversacion: EstadoAgente = estadoVacio();

export function reiniciarConversacion() {
  conversacion = estadoVacio();
}

function resumenEstado(estado: EstadoAgente) {
  return {
    borrador: estado.borrador
      ? {
          titulo: estado.borrador.titulo,
          precio: `${estado.borrador.precio_usdc} ${TOKEN_SYMBOL}`,
          partes: estado.borrador.partes.map((parte) => ({ nombre: parte.nombre, pct: `${parte.pct}%`, cuenta: parte.cuenta })),
          faltan_cuentas: estado.borrador.faltan,
        }
      : null,
    entregas_creadas: estado.entregas.map((entrega) => entrega.id),
  };
}

export async function correrAgente(entrada: string, historial: Mensaje[], opciones: Opciones): Promise<Salida> {
  const estado = conversacion;
  const mensajes: Array<{ role: string; content: string }> = [
    {
      role: "system",
      content: `${sistema()}\n\n## Estado de esta conversación\n${JSON.stringify(resumenEstado(estado))}`,
    },
    ...historial.slice(-6).map((turno) => ({ role: turno.role, content: turno.content })),
    { role: "user", content: entrada },
  ];

  let hablado = "";
  let error: string | undefined;

  try {
    for (let paso = 0; paso < MAX_PASOS; paso += 1) {
      const bruto = await pensar(mensajes);
      const accion = leerAccion(bruto);

      if (!accion) {
        hablado = bruto.replace(/```(?:json)?/gi, "").trim();
        break;
      }
      if (!accion.tool) {
        hablado = String(accion.say ?? "").trim();
        break;
      }

      const { label, detail } = etiqueta(accion.tool, accion.args ?? {}, estado);
      opciones.onPaso({ label, detail, state: "run" });
      const resultado = await ejecutarHerramienta(accion.tool, accion.args ?? {}, estado);

      if (!resultado.ok) {
        opciones.onPaso({ label, detail: resultado.error, state: "fail" });
        mensajes.push({ role: "assistant", content: bruto });
        mensajes.push({ role: "user", content: `RESULTADO ${accion.tool}: no se pudo. ${resultado.error}` });
        continue;
      }

      const creada = accion.tool === "crear_entrega" ? estado.entregas[estado.entregas.length - 1] : null;
      // El paso final se describe con el estado que dejó la herramienta, no con el que había al pedirla.
      const final = etiqueta(accion.tool, accion.args ?? {}, estado);
      opciones.onPaso({
        label: final.label,
        detail: creada ? `entrega #${creada.id}` : final.detail,
        state: "ok",
      });
      mensajes.push({ role: "assistant", content: bruto });
      mensajes.push({ role: "user", content: `RESULTADO ${accion.tool}: ${JSON.stringify(resultado.datos)}` });

      // Crear la entrega cierra el trabajo: el agente solo tiene que contarlo.
      if (creada) {
        const cierre = await pensar(mensajes).catch(() => "");
        const dicho = leerAccion(cierre);
        hablado = (dicho?.say ?? "").trim();
        break;
      }
    }
  } catch (causa) {
    error = causa instanceof Error ? causa.message : String(causa);
  }

  const creada = estado.entregas[estado.entregas.length - 1];
  if (creada) {
    try {
      const vista = await estadoEntrega(creada.id);
      opciones.onPrograma(
        programaEntrega(vista, creada.tx, hablado, nombresPorCuenta(estado.borrador), estado.borrador?.titulo ?? ""),
      );
      return { hablado: hablado || `Quedó la entrega #${creada.id} en el contrato.`, entrega: creada.id, error };
    } catch {
      opciones.onPrograma(programaCharla(hablado || `Quedó la entrega #${creada.id} en el contrato.`, estado.entregas));
      return { hablado, entrega: creada.id, error };
    }
  }

  if (estado.borrador) {
    opciones.onPrograma(programaBorrador(estado.borrador as Borrador, hablado));
    return { hablado: hablado || "Armé el borrador. Si está bien, lo creo.", error };
  }

  if (hablado) {
    opciones.onPrograma(programaCharla(hablado, estado.entregas));
    return { hablado, error };
  }

  return { hablado: "", error: error ?? "el agente no contestó" };
}
