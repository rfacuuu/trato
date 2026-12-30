import * as StellarSdk from "@stellar/stellar-sdk";

import testnet from "./testnet.json";

export const CONTRACT_ID = testnet.contractId;
export const RPC_URL = testnet.rpcUrl;
export const TOKEN_SYMBOL = testnet.tokenSymbol;
const READ_SOURCE = testnet.readSource;

export const EXPLORER_CONTRACT = `https://stellar.expert/explorer/testnet/contract/${CONTRACT_ID}`;

export type DeliverySplit = {
  collaborator: string;
  bps: number;
  pct: number;
  amount_usdc: string;
};

export type DeliveryView = {
  id: number;
  status: string;
  contract: string;
  price_usdc: string;
  price_raw: string;
  paid_out_usdc: string;
  claimed_bps: number;
  claimed_pct: number;
  claimed_count: number;
  splits: DeliverySplit[];
  owner: string;
  payer: string | null;
  created_at: string;
  paid_at: string | null;
  closed_at: string | null;
  metadata_hash: string;
  /** El nombre del proyecto tal como quedó guardado en los 32 bytes del contrato, si es texto. */
  metadata_text: string;
};

function usdc(stroops: bigint | string | number): string {
  const value = BigInt(stroops);
  const whole = (value / 10_000_000n).toLocaleString("es-AR");
  const frac = (value % 10_000_000n).toString().padStart(7, "0").replace(/0+$/, "").padEnd(2, "0");
  return `${whole},${frac}`;
}

function iso(seconds: bigint | string | number | null | undefined): string | null {
  const n = Number(seconds ?? 0);
  if (!n) return null;
  return new Date(n * 1000).toISOString().replace("T", " ").replace(".000Z", " UTC");
}

function bytesOf(bytes: unknown): number[] {
  if (!bytes) return [];
  const crudo = (bytes as { data?: number[] }).data ?? bytes;
  if (Array.isArray(crudo)) return crudo as number[];
  if (crudo instanceof Uint8Array) return Array.from(crudo);
  return [];
}

function hex(bytes: unknown): string {
  return bytesOf(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * El contrato no tiene campo de nombre: guarda 32 bytes libres. Si ahí hay texto (el nombre del
 * proyecto, rellenado con ceros), lo devolvemos; si no, cadena vacía y la fila cae al hash.
 */
function textoDeBytes(bytes: unknown): string {
  const datos = bytesOf(bytes);
  let fin = datos.length;
  while (fin > 0 && datos[fin - 1] === 0) fin -= 1;
  if (!fin) return "";
  try {
    const texto = new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(datos.slice(0, fin))).trim();
    // Los nombres del contrato llevan "·" como separador ("Identidad sonora · Radio Salta").
    return /^[\p{L}\p{N}][\p{L}\p{N} .,'&()\-/·–—]*$/u.test(texto) ? texto : "";
  } catch {
    return "";
  }
}

export type TokenInfo = { address: string; symbol: string; decimals: number };

/**
 * Which SEP-41 asset this deployment of the contract moves. The contract fixes one token in its
 * constructor, so every delivery is priced in it; nothing here assumes USDC, it asks the chain.
 */
export async function readToken(): Promise<TokenInfo> {
  const server = new StellarSdk.rpc.Server(RPC_URL);
  const account = new StellarSdk.Account(READ_SOURCE, "0");

  async function call(contract: StellarSdk.Contract, method: string): Promise<unknown> {
    const tx = new StellarSdk.TransactionBuilder(account, {
      fee: "1000000",
      networkPassphrase: StellarSdk.Networks.TESTNET,
    })
      .addOperation(contract.call(method))
      .setTimeout(30)
      .build();
    const sim = await server.simulateTransaction(tx);
    if ("error" in sim && sim.error) throw new Error(String(sim.error));
    const retval = (sim as { result?: { retval?: unknown } }).result?.retval;
    if (!retval) throw new Error("the contract returned nothing");
    return StellarSdk.scValToNative(retval as StellarSdk.xdr.ScVal);
  }

  const address = String(await call(new StellarSdk.Contract(CONTRACT_ID), "token"));
  const token = new StellarSdk.Contract(address);
  let symbol = "";
  let decimals = 7;
  try {
    symbol = String(await call(token, "symbol"));
  } catch {
    /* SEP-41 metadata is optional */
  }
  try {
    decimals = Number(await call(token, "decimals"));
  } catch {
    /* keep the default */
  }
  return { address, symbol, decimals };
}


/** El saldo real de una cuenta en el token del contrato, leído de la cadena. */
export async function readBalance(address: string): Promise<{ monto: number; simbolo: string; bruto: string }> {
  const token = await readToken();
  const server = new StellarSdk.rpc.Server(RPC_URL);
  const account = new StellarSdk.Account(READ_SOURCE, "0");
  const tx = new StellarSdk.TransactionBuilder(account, {
    fee: "1000000",
    networkPassphrase: StellarSdk.Networks.TESTNET,
  })
    .addOperation(new StellarSdk.Contract(token.address).call("balance", new StellarSdk.Address(address).toScVal()))
    .setTimeout(30)
    .build();
  const sim = await server.simulateTransaction(tx);
  if ("error" in sim && sim.error) throw new Error(String(sim.error));
  const retval = (sim as { result?: { retval?: unknown } }).result?.retval;
  if (!retval) throw new Error("el token no devolvió saldo");
  const bruto = BigInt(String(StellarSdk.scValToNative(retval as StellarSdk.xdr.ScVal)));
  return { monto: Number(bruto) / 10 ** token.decimals, simbolo: token.symbol, bruto: bruto.toString() };
}

export type Actividad = {
  tipo: "creada" | "pagada" | "cobrada" | "cerrada" | "devuelta";
  entrega: number;
  proyecto: string;
  monto: string;
  quien: string;
  hash: string;
  cuando: number;
};

const TIPOS: Record<string, Actividad["tipo"]> = {
  created: "creada",
  paid: "pagada",
  claimed: "cobrada",
  closed: "cerrada",
  refunded: "devuelta",
};

function corta(direccion: string): string {
  if (!direccion) return "";
  return direccion.slice(0, 5) + "…" + direccion.slice(-4);
}

/** Lo que pasó de verdad en el contrato, leído de los eventos de la cadena. */
export async function readActividad(limite = 12, nombres: string[] = []): Promise<Actividad[]> {
  const rpc = async (method: string, params: unknown) => {
    const r = await fetch(RPC_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    });
    const json = (await r.json()) as { result?: any; error?: { message?: string } };
    if (json.error) throw new Error(json.error.message ?? "rpc error");
    return json.result;
  };

  const latest = await rpc("getLatestLedger", undefined);
  const desde = Math.max(1, Number(latest.sequence) - 5000);
  const res = await rpc("getEvents", {
    startLedger: desde,
    filters: [{ type: "contract", contractIds: [CONTRACT_ID] }],
    pagination: { limit: 200 },
  });

  // El nombre del proyecto viaja en los 32 bytes de metadata: lo leemos tal cual. Para entregas
  // viejas, que guardaban un sha256, comparamos contra el hash de los nombres que conocemos.
  const porHash = new Map<string, string>();
  if (nombres.length) {
    const codifica = (texto: string) => crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
    for (const nombre of nombres) {
      const buffer = await codifica(nombre);
      porHash.set(
        Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join(""),
        nombre,
      );
    }
  }
  const proyectos = new Map<number, string>();
  const filas: Actividad[] = [];
  for (const evento of res.events ?? []) {
    const decodifica = (xdr: string) => StellarSdk.scValToNative(StellarSdk.xdr.ScVal.fromXDR(xdr, "base64"));
    const temas = (evento.topic ?? []).map(decodifica);
    const tipo = TIPOS[String(temas[0] ?? "")];
    if (!tipo) continue;
    const entrega = Number(temas[1] ?? 0);
    if (!proyectos.has(entrega)) {
      try {
        const vista = await readDelivery(entrega);
        proyectos.set(entrega, vista.metadata_text || porHash.get(vista.metadata_hash) || "");
      } catch {
        proyectos.set(entrega, "");
      }
    }

    const datos = (decodifica(evento.value) ?? {}) as Record<string, unknown>;
    const bruto = (datos.price ?? datos.amount ?? 0) as bigint;
    const quien = String(datos.owner ?? datos.payer ?? datos.collaborator ?? "");
    filas.push({
      tipo,
      entrega,
      proyecto: proyectos.get(entrega) || "",
      monto: usdc(bruto),
      quien: corta(quien),
      hash: String(evento.txHash ?? ""),
      cuando: Number(evento.ledgerClosedAt ? Date.parse(evento.ledgerClosedAt) / 1000 : 0),
    });
  }
  return filas.reverse().slice(0, limite);
}

/** Reads one delivery straight from the Trato contract on Stellar testnet. Read-only, nothing is signed. */
export async function readDelivery(id = 1): Promise<DeliveryView> {
  const server = new StellarSdk.rpc.Server(RPC_URL);
  const contract = new StellarSdk.Contract(CONTRACT_ID);
  const account = new StellarSdk.Account(READ_SOURCE, "0");
  const tx = new StellarSdk.TransactionBuilder(account, {
    fee: "1000000",
    networkPassphrase: StellarSdk.Networks.TESTNET,
  })
    .addOperation(contract.call("get_delivery", StellarSdk.nativeToScVal(id, { type: "u64" })))
    .setTimeout(30)
    .build();

  const sim = await server.simulateTransaction(tx);
  if ("error" in sim && sim.error) throw new Error(String(sim.error));
  const result = (sim as { result?: { retval?: unknown } }).result;
  if (!result?.retval) throw new Error("the contract returned nothing for that delivery");

  const raw = StellarSdk.scValToNative(result.retval as StellarSdk.xdr.ScVal) as Record<string, unknown>;
  const price = BigInt(String(raw.price ?? 0));
  const claimedBps = Number(raw.claimed_bps ?? 0);
  const status = Array.isArray(raw.status) ? String(raw.status[0]) : String(raw.status ?? "");

  return {
    id: Number(raw.id ?? id),
    status,
    contract: CONTRACT_ID,
    price_usdc: usdc(price),
    price_raw: price.toString(),
    paid_out_usdc: usdc(String(raw.paid_out ?? 0)),
    claimed_bps: claimedBps,
    claimed_pct: Math.round(claimedBps / 100),
    claimed_count: Number(raw.claimed_count ?? 0),
    splits: ((raw.splits as Array<{ collaborator: string; bps: number }>) ?? []).map((split) => ({
      collaborator: split.collaborator,
      bps: Number(split.bps),
      pct: Number(split.bps) / 100,
      amount_usdc: usdc((price * BigInt(split.bps)) / 10000n),
    })),
    owner: String(raw.owner ?? ""),
    payer: raw.payer ? String(raw.payer) : null,
    created_at: iso(raw.created_at as number) ?? "-",
    paid_at: iso(raw.paid_at as number),
    closed_at: iso(raw.closed_at as number),
    metadata_hash: hex(raw.metadata_hash),
    metadata_text: textoDeBytes(raw.metadata_hash),
  };
}

/** Del índice persistente, sin depender de la retención de eventos de RPC. */
export async function readOwnerDeliveries(owner: string): Promise<number[]> {
  const tx = new StellarSdk.TransactionBuilder(new StellarSdk.Account(READ_SOURCE, "0"), {
    fee: StellarSdk.BASE_FEE, networkPassphrase: StellarSdk.Networks.TESTNET,
  }).addOperation(new StellarSdk.Contract(CONTRACT_ID).call("list_by", new StellarSdk.Address(owner).toScVal()))
    .setTimeout(30).build();
  const sim = await new StellarSdk.rpc.Server(RPC_URL).simulateTransaction(tx);
  if (!StellarSdk.rpc.Api.isSimulationSuccess(sim) || !sim.result) throw new Error("No pude leer la lista en Stellar testnet.");
  return (StellarSdk.scValToNative(sim.result.retval) as bigint[]).map(Number).filter(Number.isSafeInteger);
}

/** Estado del cobro de una cuenta concreta. `claimed_count` no identifica quién cobró. */
export async function readClaimed(id: number, address: string): Promise<boolean> {
  const server = new StellarSdk.rpc.Server(RPC_URL);
  const { xdr } = StellarSdk;
  const key = xdr.LedgerKey.contractData(new xdr.LedgerKeyContractData({
    contract: new StellarSdk.Address(CONTRACT_ID).toScAddress(),
    key: xdr.ScVal.scvVec([
      xdr.ScVal.scvSymbol("Claimed"),
      StellarSdk.nativeToScVal(BigInt(id), { type: "u64" }),
      new StellarSdk.Address(address).toScVal(),
    ]),
    durability: xdr.ContractDataDurability.persistent(),
  }));
  return (await server.getLedgerEntries(key)).entries.length > 0;
}

export type Reputacion = {
  address: string;
  entregas: number;
  cerradas: number;
  depositadas: number;
  cobrado_usdc: string;
  clientes: number;
  desde: string | null;
  cerradas_lista: { id: number; nombre: string; monto: string; fecha: string | null }[];
  leidas: number;
  fallidas: number;
};

/**
 * La reputación que un cliente puede leer antes de pagar: cuántas entregas creó una cuenta, cuántas
 * se depositaron y se cerraron, cuánta plata pasó por el contrato y cuántos clientes distintos le
 * pagaron. Todo sale de la cadena (`list_by` + `get_delivery`), sin login y sin un índice propio:
 * la misma consulta que hace la app la puede hacer cualquiera con la dirección.
 */
export async function readReputacion(address: string, limite = 40): Promise<Reputacion> {
  const ids = (await readOwnerDeliveries(address)).slice(-limite);
  const vistas: DeliveryView[] = [];
  let fallidas = 0;
  for (let i = 0; i < ids.length; i += 4) {
    const lote = await Promise.allSettled(ids.slice(i, i + 4).map((id) => readDelivery(id)));
    for (const r of lote) {
      if (r.status === "fulfilled") vistas.push(r.value);
      else fallidas += 1;
    }
  }
  const cerradas = vistas.filter((d) => d.status === "Closed");
  const depositadas = vistas.filter((d) => d.status === "Paid" || d.status === "Closed");
  const totalCobrado = cerradas.reduce((suma, d) => suma + BigInt(d.price_raw), 0n);
  const clientes = new Set(depositadas.map((d) => d.payer).filter((p): p is string => Boolean(p)));
  const fechas = vistas.map((d) => d.created_at).filter((f) => f && f !== "-").sort();
  return {
    address,
    entregas: vistas.length,
    cerradas: cerradas.length,
    depositadas: depositadas.length,
    cobrado_usdc: usdc(totalCobrado),
    clientes: clientes.size,
    desde: fechas[0] ?? null,
    cerradas_lista: cerradas
      .sort((a, b) => b.id - a.id)
      .slice(0, 6)
      .map((d) => ({ id: d.id, nombre: d.metadata_text || `Entrega #${d.id}`, monto: d.price_usdc, fecha: d.closed_at })),
    leidas: vistas.length,
    fallidas,
  };
}
