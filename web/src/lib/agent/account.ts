"use client";

/**
 * La cuenta con la que se firma es la de la sesión, y la firma la hace el worker.
 *
 * El sitio es estático: si la llave estuviera acá, cualquiera la leería en el bundle. Así que la app
 * arma la transacción, la deja preparada y manda el XDR sin firmar al worker, que revisa que sea una
 * creación de entrega del contrato de Trato y la firma con la cuenta que la persona eligió al entrar.
 * La app nunca ve una llave.
 */

import * as StellarSdk from "@stellar/stellar-sdk";

import { claveDeDueno, cuentaActual, type Cuenta } from "@/lib/accounts";

const PROXY = process.env.NEXT_PUBLIC_GATEWAY_PROXY ?? "";

export function cuentaDeLaSesion(): Cuenta | null {
  return cuentaActual();
}

function mensajeDeError(status: number, detalle?: string): string {
  if (status === 429 && /daily/i.test(detalle ?? "")) {
    return "Se llegó al tope de entregas firmadas por hoy. La entrega no se creó; probá mañana.";
  }
  if (status === 429) return "Hubo muchos intentos seguidos. Esperá un minuto y volvé a probar.";
  if (status === 403) return "La cuenta de la sesión no es la que firma. Volvé a entrar y probá de nuevo.";
  if (status === 401) return "Falta la clave de Mi cuenta. Cargala en el panel de perfil (arriba a la derecha) y volvé a pedir la entrega.";
  if (status === 503) return "El servidor todavía no tiene configurada la clave de Mi cuenta.";
  if (status === 400) return `El servidor no aceptó la transacción${detalle ? `: ${detalle}` : ""}.`;
  if (status === 500) return "El servidor que firma no tiene la llave de esa cuenta.";
  return `No pude firmar la transacción (${status}).`;
}

/** Manda el XDR preparado y recibe la firma de la cuenta de la sesión. */
export async function firmarEnElWorker(xdr: string, cuenta: string): Promise<string> {
  if (!PROXY) throw new Error("Falta el servidor que firma: la app no tiene configurado el worker.");
  const encabezados: Record<string, string> = { "Content-Type": "application/json" };
  // La cuenta de Facu manda su clave de dueño; la demo de jurados firma sin clave.
  if (cuenta === "mia") {
    const clave = claveDeDueno();
    if (!clave) throw new Error("Falta la clave de Mi cuenta. Cargala en el panel de perfil (arriba a la derecha) y volvé a pedir la entrega.");
    encabezados["X-Trato-Owner"] = clave;
  }
  let respuesta: Response;
  try {
    respuesta = await fetch(`${PROXY.replace(/\/+$/, "")}/sign`, {
      method: "POST",
      headers: encabezados,
      body: JSON.stringify({ xdr, cuenta }),
    });
  } catch {
    throw new Error("No pude hablar con el servidor que firma. La entrega no se creó.");
  }
  const cuerpo = (await respuesta.json().catch(() => ({}))) as { signature?: string; error?: { message?: string } };
  if (!respuesta.ok || !cuerpo.signature) {
    throw new Error(mensajeDeError(respuesta.status, cuerpo.error?.message));
  }
  return cuerpo.signature;
}

/** Pega la firma al sobre y devuelve el XDR listo para mandar a la red. */
export function sobreFirmado(xdr: string, firma: string, direccion: string): string {
  const transaccion = StellarSdk.TransactionBuilder.fromXDR(xdr, StellarSdk.Networks.TESTNET);
  transaccion.addSignature(direccion, firma);
  return transaccion.toXDR();
}
