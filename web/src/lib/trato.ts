import * as StellarSdk from "@stellar/stellar-sdk";

export const CONTRACT_ID =
  process.env.TRATO_CONTRACT_ID ?? "CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E";

const RPC_URL = process.env.STELLAR_RPC_URL ?? "https://soroban-testnet.stellar.org";
// Any existing account works as the simulation source: nothing is signed.
const READ_SOURCE = "GA5FZOIFXWIQJXAZBVHPJGQEZNXEQWIW6DB632RLAMPTBFV3Q6PWOLO3";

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
};

function usdc(stroops: bigint | string | number): string {
  const value = Number(stroops) / 1e7;
  return value.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function iso(seconds: bigint | string | number | null | undefined): string | null {
  const n = Number(seconds ?? 0);
  if (!n) return null;
  return new Date(n * 1000).toISOString().replace("T", " ").replace(".000Z", " UTC");
}

function hex(bytes: unknown): string {
  if (!bytes) return "";
  const data = (bytes as { data?: number[] }).data ?? (bytes as number[]);
  if (!Array.isArray(data)) return "";
  return data.map((b) => b.toString(16).padStart(2, "0")).join("");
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
    limit: 60,
  });

  // El contrato guarda el hash del nombre del proyecto. Calculamos el hash de los nombres que
  // conocemos y lo comparamos: si coincide, la fila puede decir el nombre sin inventar nada.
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
    if (entrega < 2) continue; // la #1 es una prueba vieja sin pagar: no entra al historial
    if (!proyectos.has(entrega) && porHash.size) {
      try {
        const vista = await readDelivery(entrega);
        proyectos.set(entrega, porHash.get(vista.metadata_hash) ?? "");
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
      proyecto: proyectos.get(entrega) ?? "",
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
  };
}
