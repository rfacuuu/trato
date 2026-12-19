"use client";

/**
 * La cuenta de Trato: una cuenta de Stellar testnet que vive en este navegador.
 *
 * El sitio es estático, así que no hay servidor que firme. La entrega la firma la cuenta de la
 * persona, que se crea la primera vez que el agente la necesita y se financia con el friendbot de
 * testnet. Acá solo se firma en testnet: mainnet no está en juego.
 */

import * as StellarSdk from "@stellar/stellar-sdk";

const STORAGE = "trato.account.secret";
const HORIZON = "https://horizon-testnet.stellar.org";

export type Cuenta = { publicKey: string; secret: string };

function pareceSecreto(secret: string): boolean {
  return /^S[A-Z2-7]{55}$/.test(secret);
}

export function cuentaGuardada(): Cuenta | null {
  if (typeof window === "undefined") return null;
  const secret = window.localStorage.getItem(STORAGE) ?? "";
  if (!pareceSecreto(secret)) return null;
  try {
    return { secret, publicKey: StellarSdk.Keypair.fromSecret(secret).publicKey() };
  } catch {
    return null;
  }
}

/** La cuenta de esta persona. Si todavía no tiene, se crea acá y queda guardada en el navegador. */
export function cuenta(): Cuenta {
  const guardada = cuentaGuardada();
  if (guardada) return guardada;
  const par = StellarSdk.Keypair.random();
  if (typeof window !== "undefined") window.localStorage.setItem(STORAGE, par.secret());
  return { secret: par.secret(), publicKey: par.publicKey() };
}

export async function existeEnRed(publicKey: string): Promise<boolean> {
  try {
    await new StellarSdk.Horizon.Server(HORIZON).loadAccount(publicKey);
    return true;
  } catch {
    return false;
  }
}

/** Deja la cuenta lista para firmar: si todavía no existe en testnet, la financia el friendbot. */
export async function prepararCuenta(publicKey: string): Promise<{ lista: boolean; nota?: string }> {
  if (await existeEnRed(publicKey)) return { lista: true };
  try {
    const respuesta = await fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(publicKey)}`);
    if (!respuesta.ok) return { lista: false, nota: `el friendbot respondió ${respuesta.status}` };
  } catch (error) {
    return { lista: false, nota: error instanceof Error ? error.message : String(error) };
  }
  for (let intento = 0; intento < 8; intento += 1) {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    if (await existeEnRed(publicKey)) return { lista: true };
  }
  return { lista: false, nota: "la cuenta se financió pero la red todavía no la ve" };
}
