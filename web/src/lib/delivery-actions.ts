"use client";

import * as S from "@stellar/stellar-sdk";
import { sesion } from "@/lib/accounts";
import { RPC_URL } from "@/lib/trato";

export type DeliveryAction =
  | { action: "create_delivery"; title: string; price: string; splits: { address: string; bps: number }[] }
  | { action: "pay"; id: number; expectedPrice: string }
  | { action: "claim" | "close"; id: number };

export class TransactionError extends Error {
  constructor(message: string, readonly hash?: string, readonly uncertain = false) {
    super(message);
  }
}

const proxy = process.env.NEXT_PUBLIC_GATEWAY_PROXY ?? "";
const knownHash = (hash?: string) => hash && /^[0-9a-f]{64}$/.test(hash) ? hash : undefined;
export const transactionLink = (hash: string) => `https://stellar.expert/explorer/testnet/tx/${hash}`;

export async function confirmDelivery(hash: string) {
  const rpc = new S.rpc.Server(RPC_URL, { timeout: 8_000 });
  for (let attempt = 0; attempt < 15; attempt += 1) {
    try {
      const tx = await rpc.getTransaction(hash);
      if (tx.status === "SUCCESS") return { hash, value: tx.returnValue ? S.scValToNative(tx.returnValue) : undefined };
      if (tx.status === "FAILED") throw new TransactionError("La transacción falló en Stellar testnet.", hash);
    } catch (error) {
      if (error instanceof TransactionError) throw error;
    }
    if (attempt < 14) await new Promise((resolve) => setTimeout(resolve, 1500));
  }
  throw new TransactionError("Todavía no pude confirmar esta operación. Consultá la transacción antes de volver a enviarla.", hash, true);
}

export async function runDeliveryAction(action: DeliveryAction, onSubmitted: (hash: string) => void) {
  const current = sesion();
  if (!current) throw new TransactionError("Entrá a Trato para firmar.");
  if (!proxy) throw new TransactionError("Falta configurar el servidor que firma.");
  let response;
  try {
    response = await fetch(`${proxy.replace(/\/+$/, "")}/delivery/transaction`, {
      method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${current.token}` },
      body: JSON.stringify(action), signal: AbortSignal.timeout(35_000),
    });
  } catch {
    throw new TransactionError("No recibí respuesta del servidor. Actualizá la entrega y revisá el historial antes de volver a enviar.", undefined, true);
  }
  const body = (await response.json().catch(() => ({}))) as { hash?: string; error?: { message?: string } };
  const hash = knownHash(body.hash);
  if (hash && (response.ok || response.status >= 500)) {
    onSubmitted(hash);
    return confirmDelivery(hash);
  }
  if (!response.ok) {
    throw new TransactionError(body.error?.message ?? "El servidor no aceptó la transacción.", hash);
  }
  throw new TransactionError("El servidor no devolvió un hash. Revisá el historial antes de volver a enviar.", undefined, true);
}
