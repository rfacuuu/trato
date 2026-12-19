"use client";

/**
 * La pantalla de la respuesta, escrita en OpenUI Lang a partir de lo que de verdad pasó:
 * el borrador que armó el agente o la entrega que leyó del contrato.
 */

import { TOKEN_SYMBOL } from "@/lib/trato";
import { EXPLORER_CONTRACT, type DeliveryView } from "@/lib/trato";
import type { Borrador } from "@/lib/agent/tools";

function limpio(texto: string, limite = 200): string {
  return String(texto ?? "")
    .replace(/["\\]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, limite);
}

function tono(texto: string): "ok" | "info" | "warn" | "bad" {
  return /no pude|falló|error|falta|no se pudo/i.test(texto) ? "warn" : "ok";
}

export function programaBorrador(borrador: Borrador, dicho: string): string {
  const partes = borrador.partes;
  const lineas = [
    `root = Sheet("${limpio(borrador.titulo, 70)}", [money, split, facts, note, acts], "Borrador, todavía no está en cadena", "borrador")`,
    `money = Money("Precio", "${borrador.precio_usdc} ${TOKEN_SYMBOL}", "${partes.length} ${partes.length === 1 ? "persona" : "personas"} en el reparto")`,
    `split = Split("Cómo se reparte", [${partes.map((_, indice) => `s${indice + 1}`).join(", ")}])`,
    ...partes.map(
      (parte, indice) => `s${indice + 1} = Share("${limpio(parte.nombre, 28)}", "${parte.pct}%", "${parte.monto_usdc}")`,
    ),
    `facts = Facts("Detalles", [f1, f2, f3])`,
    `f1 = Row("Cliente", "${limpio(borrador.cliente ?? "sin cliente todavía", 40)}")`,
    `f2 = Row("Entrega", "${limpio(borrador.vence ?? "sin fecha", 20)}")`,
    `f3 = Row("Red", "Stellar testnet", "se firma con tu cuenta")`,
  ];
  if (borrador.faltan.length) {
    lineas.push(
      `note = Note("Falta la cuenta para cobrar de ${limpio(borrador.faltan.join(" y "), 60)}. Pasámela y la creo.", "warn")`,
    );
  } else {
    lineas.push(`note = Note("${limpio(dicho || "Está todo: si querés, la creo en el contrato.", 180)}", "info")`);
  }
  lineas.push(`acts = Actions([b1, b2])`);
  lineas.push(
    borrador.faltan.length
      ? `b1 = Button("Cambiar el reparto", @ToAssistant("Quiero cambiar el reparto de este trato"), "secondary")`
      : `b1 = Button("Crear la entrega", @ToAssistant("Creá la entrega"), "primary")`,
  );
  lineas.push(`b2 = Button("Abrir el contrato", @OpenUrl("${EXPLORER_CONTRACT}"), "ghost")`);
  return lineas.join("\n");
}

export function programaEntrega(
  entrega: DeliveryView,
  tx: string | null,
  dicho: string,
  nombres: Record<string, string> = {},
  tituloDeRespaldo = "",
): string {
  const partes = entrega.splits;
  const titulo = entrega.metadata_text || tituloDeRespaldo || `Entrega #${entrega.id}`;
  const cobrado = entrega.claimed_pct > 0;
  const etiquetaMoneda = cobrado ? "En custodia" : "Precio";
  const notaMoneda = cobrado
    ? `${entrega.claimed_pct}% cobrado entre ${partes.length} cuentas`
    : "el cliente todavía no pagó";
  const lineas = [
    `root = Sheet("Entrega #${entrega.id} · ${limpio(titulo, 60)}", [money, split, facts, note, acts], "Creada en el contrato · Stellar testnet", "creada")`,
    `money = Money("${etiquetaMoneda}", "${entrega.price_usdc} ${TOKEN_SYMBOL}", "${notaMoneda}")`,
    `split = Split("Cómo se reparte", [${partes.map((_, indice) => `s${indice + 1}`).join(", ")}])`,
    ...partes.map((parte, indice) => {
      const nombre = nombres[parte.collaborator] ?? `${parte.collaborator.slice(0, 6)}…${parte.collaborator.slice(-4)}`;
      return `s${indice + 1} = Share("${limpio(nombre, 22)}", "${parte.pct}%", "${parte.amount_usdc}")`;
    }),
    `facts = Facts("En el contrato", [f1, f2])`,
    `f1 = Row("Estado", "${entrega.status}", "${entrega.claimed_bps} de 10000 puntos cobrados")`,
    `f2 = Row("Creada", "${limpio(entrega.created_at, 30)}")`,
    `note = Note("${limpio(dicho || "La entrega ya está en el contrato. El cliente paga y cada uno cobra su parte.", 180)}", "${tono(dicho)}")`,
    `acts = Actions([b1, b2])`,
  ];
  if (tx) {
    lineas.push(`b1 = Button("Ver la transacción", @OpenUrl("https://stellar.expert/explorer/testnet/tx/${tx}"), "primary")`);
  } else {
    lineas.push(`b1 = Button("Abrir el contrato", @OpenUrl("${EXPLORER_CONTRACT}"), "ghost")`);
  }
  lineas.push(`b2 = Button("¿Cómo sigue?", @ToAssistant("¿Cómo sigue la entrega #${entrega.id}?"), "secondary")`);
  return lineas.join("\n");
}

export function programaCharla(dicho: string, entregas: Array<{ id: number }> = []): string {
  const lineas = [
    `root = Sheet("Trato", [note, acts], "El agente", "agente")`,
    `note = Note("${limpio(dicho || "Decime qué trabajo hiciste, para quién y cuánto cobrás, y armo el trato.", 400)}", "${tono(dicho)}")`,
    `acts = Actions([b1])`,
  ];
  if (entregas.length) {
    lineas.push(`b1 = Button("¿Cómo sigue la entrega #${entregas[entregas.length - 1].id}?", @ToAssistant("¿Cómo sigue la entrega #${entregas[entregas.length - 1].id}?"), "secondary")`);
  } else {
    lineas.push(`b1 = Button("¿Qué necesito para crear un trato?", @ToAssistant("¿Qué necesito para crear un trato?"), "secondary")`);
  }
  return lineas.join("\n");
}
