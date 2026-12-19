"use client";

/**
 * Las herramientas del agente, corriendo en el navegador contra el contrato de Trato.
 *
 * Son las mismas que expone openclaw/mcp/trato-mcp.mjs para el CLI de OpenClaw: leer el contrato,
 * armar el borrador con las cuentas de cada persona, recordar una cuenta nueva y crear la entrega
 * firmando con la cuenta de esta persona. Acá no hay servidor: la cadena es el estado.
 */

import * as StellarSdk from "@stellar/stellar-sdk";
import { Client } from "@stellar/stellar-sdk/contract";

import { CONTRACT_ID, RPC_URL, TOKEN_SYMBOL, readActividad, readDelivery, readToken, type DeliveryView } from "@/lib/trato";
import { cuentaDeLaSesion, firmarEnElWorker, sobreFirmado } from "@/lib/agent/account";

const DECIMALES = 10_000_000n;
const BPS = 10_000;
const CONTACTOS = "trato.agent.contacts";

export type Parte = {
  nombre: string;
  pct: number;
  bps: number;
  monto_usdc: string;
  cuenta: string | null;
};

export type Borrador = {
  brief: string;
  titulo: string;
  cliente: string | null;
  trabajo: string | null;
  vence: string | null;
  precio_usdc: string;
  precio_stroops: string;
  partes: Parte[];
  faltan: string[];
  avisos: string[];
};

export type EntregaCreada = { id: number; tx: string; explorer: string; titulo: string };

export type EstadoAgente = {
  borrador: Borrador | null;
  entregas: EntregaCreada[];
};

export function estadoVacio(): EstadoAgente {
  return { borrador: null, entregas: [] };
}

// ---------- números ----------

/** "800", "800,50", "1.200", "u$s 1.200" -> número. La coma es decimal, el punto de miles se cae. */
export function aNumero(valor: unknown): number {
  if (typeof valor === "number") return valor;
  let texto = String(valor ?? "").trim().replace(/[^\d.,-]/g, "");
  if (!texto) return Number.NaN;
  if (texto.includes(",") && texto.includes(".")) texto = texto.replace(/\./g, "").replace(",", ".");
  else if (texto.includes(",")) texto = texto.replace(",", ".");
  else if (/\.\d{3}(\D|$)/.test(texto)) texto = texto.replace(/\./g, "");
  return Number(texto);
}

export function aStroops(valor: string | number): bigint {
  const numero = aNumero(valor);
  if (!Number.isFinite(numero) || numero <= 0) throw new Error("El precio tiene que ser mayor a cero.");
  return BigInt(Math.round(numero * 1e7));
}

export function aUsdc(stroops: bigint): string {
  const numero = Number(stroops) / Number(DECIMALES);
  return numero.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function textoUsdc(stroops: bigint): string {
  return `${aUsdc(stroops)} ${TOKEN_SYMBOL}`;
}

// ---------- contactos ----------

export function contactos(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const crudo = JSON.parse(window.localStorage.getItem(CONTACTOS) ?? "{}");
    return crudo && typeof crudo === "object" ? (crudo as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function cuentaDe(nombre: string): string | null {
  const clave = String(nombre || "").trim().toLowerCase();
  if (!clave) return null;
  return contactos()[clave] ?? null;
}

export function recordarCuenta(nombre: string, direccion: string): { nombre: string; cuenta: string } {
  const limpia = String(direccion || "").trim().toUpperCase();
  if (!/^G[A-Z2-7]{55}$/.test(limpia)) throw new Error("Esa dirección no parece una cuenta de Stellar.");
  const etiqueta = String(nombre || "").trim();
  if (!etiqueta) throw new Error("Falta el nombre de la persona.");
  if (typeof window !== "undefined") {
    const todas = { ...contactos(), [etiqueta.toLowerCase()]: limpia };
    window.localStorage.setItem(CONTACTOS, JSON.stringify(todas));
  }
  return { nombre: etiqueta, cuenta: limpia };
}

// ---------- borrador ----------

export type ArgsBorrador = {
  brief?: string;
  precio_usdc?: string | number;
  titulo?: string;
  cliente?: string;
  trabajo?: string;
  vence?: string;
  partes?: Array<{ nombre?: string; pct?: number | string; cuenta?: string }>;
};

export function armarBorrador(args: ArgsBorrador): Borrador {
  const brief = String(args.brief ?? "").trim();
  if (!brief) throw new Error("Falta el brief: contá qué trabajo se hizo.");

  const precioUsdc = String(args.precio_usdc ?? "").trim();
  if (!precioUsdc) throw new Error("Falta el precio en el token de prueba.");
  const stroops = aStroops(precioUsdc);

  const crudas = Array.isArray(args.partes) ? args.partes : [];
  if (!crudas.length) throw new Error("Falta el reparto: al menos una persona que cobre.");

  const nombres = crudas.map((parte, indice) => String(parte?.nombre ?? `parte ${indice + 1}`).trim());
  const repetidos = nombres.filter((nombre, indice) => nombres.indexOf(nombre) !== indice);
  if (repetidos.length) throw new Error(`Hay una parte repetida en el reparto: ${[...new Set(repetidos)].join(", ")}.`);

  let bps = crudas.map((parte) => {
    const numero = aNumero(parte?.pct);
    if (!Number.isFinite(numero) || numero <= 0) throw new Error(`La parte de ${parte?.nombre ?? "alguien"} no tiene porcentaje.`);
    return Math.round(numero * 100);
  });
  const suma = bps.reduce((total, valor) => total + valor, 0);
  if (suma !== BPS) {
    const desvio = BPS - suma;
    if (Math.abs(desvio) <= 4) {
      const mayor = bps.indexOf(Math.max(...bps));
      bps = bps.map((valor, indice) => (indice === mayor ? valor + desvio : valor));
    } else {
      throw new Error(`El reparto suma ${(suma / 100).toFixed(0)}% y tiene que sumar 100%.`);
    }
  }

  const partes: Parte[] = crudas.map((parte, indice) => {
    const explicita = String(parte?.cuenta ?? "").trim().toUpperCase();
    const recordada = explicita ? null : cuentaDe(nombres[indice]);
    const direccion = explicita || recordada || null;
    if (direccion && !/^G[A-Z2-7]{55}$/.test(direccion)) {
      throw new Error(`La cuenta de ${nombres[indice]} no parece una cuenta de Stellar: ${direccion}`);
    }
    return {
      nombre: nombres[indice],
      pct: Number((bps[indice] / 100).toFixed(2)),
      bps: bps[indice],
      monto_usdc: textoUsdc((stroops * BigInt(bps[indice])) / BigInt(BPS)),
      cuenta: direccion,
    };
  });

  const conCuenta = partes.map((parte) => parte.cuenta).filter(Boolean) as string[];
  const cuentaRepetida = conCuenta.filter((direccion, indice) => conCuenta.indexOf(direccion) !== indice);
  if (cuentaRepetida.length) {
    throw new Error(
      `Dos partes tienen la misma cuenta (${[...new Set(cuentaRepetida)].join(", ")}): el contrato pide una cuenta distinta por persona.`,
    );
  }

  const cliente = args.cliente ? String(args.cliente).trim() : null;
  const trabajo = args.trabajo ? String(args.trabajo).trim() : null;
  const titulo =
    String(args.titulo ?? "").trim() || [trabajo, cliente].filter(Boolean).join(" · ") || brief.slice(0, 48);

  const faltan = partes.filter((parte) => !parte.cuenta).map((parte) => parte.nombre);
  const avisos: string[] = [];
  const vence = args.vence ? String(args.vence).trim() : null;
  if (!vence) avisos.push("Sin fecha de entrega: el contrato no la exige, pero el cliente la va a querer.");
  else if (/^\d{4}-\d{2}-\d{2}$/.test(vence) && vence < new Date().toISOString().slice(0, 10)) {
    avisos.push("La fecha de entrega ya pasó.");
  }
  if (faltan.length) {
    avisos.push(`Falta la cuenta para cobrar de: ${faltan.join(", ")}.`);
  }

  return {
    brief,
    titulo,
    cliente,
    trabajo,
    vence,
    precio_usdc: aUsdc(stroops),
    precio_stroops: stroops.toString(),
    partes,
    faltan,
    avisos,
  };
}

// ---------- cadena ----------

/**
 * El contrato guarda 32 bytes libres y la app los lee como texto: el nombre del proyecto tiene que
 * entrar en ese molde. Se limpian los signos que la app no sabe leer (guiones largos, puntos medios)
 * para que la entrega aparezca con nombre en el historial y no como un hash.
 */
export function bytesDelTitulo(titulo: string): Uint8Array {
  const limpio = titulo
    .normalize("NFC")
    .replace(/[^\p{L}\p{N} .,'&()\-/]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  const encoder = new TextEncoder();
  let seguro = "";
  for (const char of limpio) {
    if (encoder.encode(seguro + char).length > 32) break;
    seguro += char;
  }
  const crudo = encoder.encode(seguro);
  const bytes = new Uint8Array(32);
  bytes.set(crudo.slice(0, 32));
  return bytes;
}

/** El cliente de contrato tipa sus métodos desde el spec; acá alcanza con la forma que usamos. */
type ClienteTrato = {
  create_delivery: (args: {
    owner: string;
    price: bigint;
    splits: Array<{ collaborator: string; bps: number }>;
    metadata_hash: Uint8Array;
  }) => Promise<{
    simulation?: { error?: unknown };
    signAndSend: (opciones: {
      signTransaction: (xdr: string) => Promise<{ signedTxXdr: string; signerAddress: string }>;
    }) => Promise<{
      getTransactionResponse?: { status?: string };
      sendTransactionResponse?: { hash?: string };
      result?: unknown;
    }>;
  }>;
};

export async function crearEntrega(borrador: Borrador): Promise<EntregaCreada> {
  if (borrador.faltan.length) {
    throw new Error(`Todavía falta la cuenta para cobrar de: ${borrador.faltan.join(", ")}.`);
  }
  const sesion = cuentaDeLaSesion();
  if (!sesion) throw new Error("Entrá a Trato con una cuenta para poder firmar la entrega.");
  let enviada;
  try {
    const cliente = (await Client.from({
      contractId: CONTRACT_ID,
      networkPassphrase: StellarSdk.Networks.TESTNET,
      rpcUrl: RPC_URL,
      publicKey: sesion.direccion,
    })) as unknown as ClienteTrato;
    const transaccion = await cliente.create_delivery({
      owner: sesion.direccion,
      price: BigInt(borrador.precio_stroops),
      splits: borrador.partes.map((parte) => ({ collaborator: parte.cuenta as string, bps: parte.bps })),
      metadata_hash: bytesDelTitulo(borrador.titulo),
    });
    if (transaccion.simulation && transaccion.simulation.error) {
      throw new Error(`La simulación del contrato falló: ${JSON.stringify(transaccion.simulation.error).slice(0, 240)}`);
    }
    // La llave no está en el navegador: el XDR preparado va al worker y vuelve firmado.
    enviada = await transaccion.signAndSend({
      signTransaction: async (xdr: string) => {
        const firma = await firmarEnElWorker(xdr, sesion.id);
        return { signedTxXdr: sobreFirmado(xdr, firma, sesion.direccion), signerAddress: sesion.direccion };
      },
    });
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : String(error);
    if (/insufficient|underfunded|tx_insufficient_balance/i.test(mensaje)) {
      throw new Error("La cuenta que firma no tiene saldo para la comisión de red. Probá de nuevo en un minuto.");
    }
    if (/timeout|timed out|ECONN|fetch failed|network/i.test(mensaje)) {
      throw new Error("No pude hablar con la red en ese momento. Revisá el historial antes de volver a enviar.");
    }
    throw error;
  }

  const estado = enviada.getTransactionResponse?.status;
  const hash = String(enviada.sendTransactionResponse?.hash ?? "");
  if (estado !== "SUCCESS") {
    throw new Error(`La transacción no confirmó (${estado ?? "sin estado"}).${hash ? ` https://stellar.expert/explorer/testnet/tx/${hash}` : ""}`);
  }

  const resultado = enviada.result as unknown;
  let id = 0;
  if (resultado != null) {
    const caja = resultado as { value?: unknown; constructor?: { name?: string } };
    const valor = caja.constructor?.name === "Ok" ? caja.value : resultado;
    id = Number(valor);
  }
  if (!id) throw new Error("La entrega se creó pero no pude leer su número. Mirá el explorador.");

  return { id, tx: hash, explorer: `https://stellar.expert/explorer/testnet/tx/${hash}`, titulo: borrador.titulo };
}

export async function leerContrato(): Promise<{
  contrato: string;
  red: string;
  moneda: string;
  entregas: Array<{ id: number; proyecto: string; estado: string; monto: string }>;
}> {
  let moneda = TOKEN_SYMBOL;
  try {
    moneda = (await readToken()).symbol || TOKEN_SYMBOL;
  } catch {
    /* si la cadena no responde queda el símbolo de la configuración de testnet */
  }
  let entregas: Array<{ id: number; proyecto: string; estado: string; monto: string }> = [];
  try {
    const actividad = await readActividad(6);
    const vistos = new Set<number>();
    entregas = actividad
      .filter((fila) => (vistos.has(fila.entrega) ? false : vistos.add(fila.entrega)))
      .map((fila) => ({ id: fila.entrega, proyecto: fila.proyecto, estado: fila.tipo, monto: `${fila.monto} ${TOKEN_SYMBOL}` }));
  } catch {
    /* el historial es opcional para responder */
  }
  return { contrato: CONTRACT_ID, red: "Stellar testnet", moneda, entregas };
}

export async function estadoEntrega(id: number): Promise<DeliveryView> {
  return readDelivery(id);
}

// ---------- ejecución ----------

export type ResultadoHerramienta = { ok: boolean; datos?: unknown; error?: string };

function resumenBorrador(borrador: Borrador) {
  return {
    titulo: borrador.titulo,
    precio: `${borrador.precio_usdc} ${TOKEN_SYMBOL}`,
    partes: borrador.partes.map((parte) => ({
      nombre: parte.nombre,
      pct: `${parte.pct}%`,
      monto: parte.monto_usdc,
      cuenta: parte.cuenta ?? "falta",
    })),
    faltan_cuentas: borrador.faltan,
    avisos: borrador.avisos,
  };
}

export async function ejecutarHerramienta(
  nombre: string,
  args: Record<string, unknown>,
  estado: EstadoAgente,
): Promise<ResultadoHerramienta> {
  try {
    switch (nombre) {
      case "mi_cuenta": {
        const sesion = cuentaDeLaSesion();
        if (!sesion) return { ok: false, error: "Todavía no entró ninguna cuenta." };
        return {
          ok: true,
          datos: { cuenta: sesion.direccion, nombre: sesion.nombre, red: "Stellar testnet", contrato: CONTRACT_ID },
        };
      }
      case "leer_contrato":
        return { ok: true, datos: await leerContrato() };
      case "armar_borrador": {
        const borrador = armarBorrador(args as ArgsBorrador);
        estado.borrador = borrador;
        return { ok: true, datos: resumenBorrador(borrador) };
      }
      case "recordar_cuenta": {
        const guardada = recordarCuenta(String(args.nombre ?? ""), String(args.cuenta ?? ""));
        if (estado.borrador) {
          const partes = estado.borrador.partes.map((parte) =>
            parte.nombre.toLowerCase() === guardada.nombre.toLowerCase() ? { ...parte, cuenta: guardada.cuenta } : parte,
          );
          estado.borrador = {
            ...estado.borrador,
            partes,
            faltan: partes.filter((parte) => !parte.cuenta).map((parte) => parte.nombre),
          };
        }
        return { ok: true, datos: { guardada: guardada.nombre, cuenta: guardada.cuenta } };
      }
      case "crear_entrega": {
        if (args.confirmar !== true) {
          return { ok: false, error: "Crear la entrega es una escritura en cadena: hace falta confirmar true." };
        }
        if (!estado.borrador) return { ok: false, error: "Todavía no hay un borrador armado." };
        const creada = await crearEntrega(estado.borrador);
        estado.entregas.push(creada);
        return { ok: true, datos: creada };
      }
      case "estado_entrega": {
        const id = Number(args.id);
        if (!Number.isFinite(id) || id <= 0) return { ok: false, error: "Falta el número de entrega." };
        const vista = await estadoEntrega(id);
        return {
          ok: true,
          datos: {
            id: vista.id,
            titulo: vista.metadata_text || null,
            estado: vista.status,
            precio: `${vista.price_usdc} ${TOKEN_SYMBOL}`,
            cobrado: `${vista.claimed_pct}%`,
            partes: vista.splits.map((parte) => ({ cuenta: parte.collaborator, pct: `${parte.pct}%`, monto: `${parte.amount_usdc} ${TOKEN_SYMBOL}` })),
          },
        };
      }
      default:
        return { ok: false, error: `No existe la herramienta ${nombre}.` };
    }
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}
