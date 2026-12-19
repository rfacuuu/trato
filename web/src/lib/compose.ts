"use client";

/**
 * The two sheets the fixed UI can write by itself, without a model.
 *
 * With a model connected, Enviar and Recibir ask OpenUI for the screen. Without one the screen still has
 * to say something true, so these build the same Sheet in OpenUI Lang from the form and from the chain.
 */

import { CONTRACT_ID, EXPLORER_CONTRACT, type DeliveryView } from "@/lib/trato";

type Part = { wallet: string; pct: string };

function short(address: string) {
  const clean = address.trim();
  if (clean.length <= 14) return clean || "Sin wallet";
  return `${clean.slice(0, 6)}…${clean.slice(-6)}`;
}

function usd(value: number) {
  return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function quote(text: string) {
  return text.replace(/["\\]/g, "").slice(0, 90);
}

export function draftProgram(input: { work: string; price: string; parts: Part[] }): string {
  const price = Number(input.price) || 0;
  const shares = input.parts.map((part, index) => {
    const pct = Number(part.pct) || 0;
    return {
      name: short(part.wallet) || `Colaborador ${index + 1}`,
      pct,
      amount: usd((price * pct) / 100),
    };
  });
  const rows = shares.map((share, index) => `s${index + 1} = Share("${share.name}", "${share.pct}%", "${share.amount} USDC")`);
  const stroops = Math.round(price * 1e7);
  const bps = shares.map((share) => share.pct * 100).join(" / ");

  return [
    `root = Sheet("${quote(input.work)}", [money, split, call, acts], "Borrador, todavía no está en cadena", "draft")`,
    `money = Money("Precio", "${usd(price)} USDC", "${shares.length} personas en el reparto")`,
    `split = Split("Reparto", [${shares.map((_, index) => `s${index + 1}`).join(", ")}])`,
    ...rows,
    `call = Call("create_delivery", "${CONTRACT_ID}", ["price: ${stroops}", "splits: ${bps}"])`,
    `acts = Actions([b1, b2])`,
    `b1 = Button("Ajustar el reparto", @ToAssistant("Quiero cambiar el reparto de este trato"), "secondary")`,
    `b2 = Button("Abrir el contrato", @OpenUrl("${EXPLORER_CONTRACT}"), "ghost")`,
  ].join("\n");
}

export function claimProgram(delivery: DeliveryView, wallet: string): string {
  const mine = delivery.splits.find((split) => split.collaborator.toUpperCase() === wallet.trim().toUpperCase());
  const lines = [
    `root = Sheet("Entrega #${delivery.id}", [money, split, facts, note], "Leída del contrato en Stellar testnet", "${delivery.status}")`,
    `money = Money("En custodia", "${delivery.price_usdc} USDC", "${delivery.claimed_pct}% cobrado entre ${delivery.splits.length} cuentas")`,
    `split = Split("Reparto", [${delivery.splits.map((_, index) => `s${index + 1}`).join(", ")}])`,
    ...delivery.splits.map(
      (split, index) =>
        `s${index + 1} = Share("${short(split.collaborator)}", "${split.pct}%", "${split.amount_usdc} USDC")`,
    ),
    `facts = Facts("En cadena", [f1, f2, f3])`,
    `f1 = Row("Estado", "${delivery.status}", "${delivery.claimed_bps} de 10000 bps cobrados")`,
    `f2 = Row("Pagó", "${delivery.payer ? short(delivery.payer) : "nadie todavía"}")`,
    `f3 = Row("Creada", "${delivery.created_at}")`,
  ];

  if (mine) {
    lines.push(
      `note = Note("Tu parte es ${mine.pct}%: ${mine.amount_usdc} USDC.${delivery.status === "Closed" ? " Ya está cobrada." : " Se cobra cuando el dueño cierra la entrega."}", "ok")`,
    );
  } else {
    lines.push(
      `note = Note("Esta wallet no está en el reparto de la entrega #${delivery.id}.", "warn")`,
    );
  }

  lines.push(`acts = Actions([b1])`);
  lines.push(`b1 = Button("Abrir el contrato", @OpenUrl("${EXPLORER_CONTRACT}"), "ghost")`);
  return lines.join("\n");
}
