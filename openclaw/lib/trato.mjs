// Trato core: brief -> delivery draft -> Soroban testnet.
// Shared by the OpenClaw MCP server and the local console.
import { createHash, randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Keypair, Networks, TransactionBuilder } from '@stellar/stellar-sdk';
import { Client } from '@stellar/stellar-sdk/contract';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, '..');
export const STATE_DIR = process.env.TRATO_STATE_DIR || path.join(ROOT, '.state');
export const STATE_FILE = path.join(STATE_DIR, 'state.json');

// El contrato activo del demo (TST). El despliegue anterior, en USDC, quedó como histórico:
// crear entregas ahí no aparece en la app. Se puede pisar con TRATO_CONTRACT_ID.
export const CONTRACT_ID =
  process.env.TRATO_CONTRACT_ID || 'CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E';
export const RPC_URL = process.env.TRATO_RPC_URL || 'https://soroban-testnet.stellar.org';
export const NETWORK = 'testnet';
export const NETWORK_PASSPHRASE = Networks.TESTNET;
export const BPS = 10000;
const STROOP = 10_000_000n; // USDC has 7 decimals
export const explorerTx = (hash) => `https://stellar.expert/explorer/testnet/tx/${hash}`;

// ---------- state ----------
function emptyState() {
  return { drafts: [], deliveries: [] };
}
export function readState() {
  try {
    return { ...emptyState(), ...JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) };
  } catch {
    return emptyState();
  }
}
function writeState(state) {
  fs.mkdirSync(STATE_DIR, { recursive: true });
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
  return state;
}
export function saveDraft(draft) {
  const state = readState();
  // A new draft for the same brief supersedes the pending ones built from it,
  // so editing never leaves duplicates waiting for approval.
  const keep = state.drafts.filter(
    (d) => d.draft_id !== draft.draft_id && !(d.status === 'draft' && d.brief === draft.brief),
  );
  state.drafts = [draft, ...keep].slice(0, 50);
  writeState(state);
  return draft;
}
const CONTACTS_FILE = path.join(STATE_DIR, 'contacts.json');
export function loadContacts() {
  try {
    return JSON.parse(fs.readFileSync(CONTACTS_FILE, 'utf8'));
  } catch {
    return {};
  }
}
export function contacts() {
  return loadContacts();
}
export function saveContact(label, address) {
  const clean = String(address || '').trim().toUpperCase();
  if (!/^[GC][A-Z2-7]{55}$/.test(clean)) throw new Error('Esa dirección no parece una cuenta de Stellar.');
  const key = String(label || '').trim().toLowerCase();
  if (!key) throw new Error('Falta el nombre de la persona.');
  const all = loadContacts();
  all[key] = clean;
  fs.mkdirSync(STATE_DIR, { recursive: true });
  fs.writeFileSync(CONTACTS_FILE, JSON.stringify(all, null, 2));
  return { label: String(label).trim(), address: clean };
}

function addressFor(label, explicit) {
  if (explicit) return explicit;
  const contacts = loadContacts();
  const key = String(label || '').toLowerCase().trim();
  return contacts[key] || null;
}

export function findDraft(draftId) {
  return readState().drafts.find((d) => d.draft_id === draftId) || null;
}
export function pendingDrafts() {
  return readState().drafts.filter((d) => d.status !== 'created');
}

// ---------- money + hashing ----------
export function usdcToStroops(value) {
  const n = Number(String(value).replace(',', '.'));
  if (!Number.isFinite(n) || n <= 0) throw new Error(`El precio tiene que ser mayor a cero.`);
  return BigInt(Math.round(n * 1e7)).toString();
}
export function stroopsToUsdc(stroops) {
  const n = BigInt(stroops);
  const whole = n / STROOP;
  const frac = (n % STROOP).toString().padStart(7, '0').replace(/0+$/, '');
  return frac ? `${whole}.${frac}` : `${whole}`;
}
function canonical(obj) {
  if (Array.isArray(obj)) return `[${obj.map(canonical).join(',')}]`;
  if (obj && typeof obj === 'object') {
    const keys = Object.keys(obj).sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonical(obj[k])}`).join(',')}}`;
  }
  return JSON.stringify(obj);
}
export const sha256hex = (text) => createHash('sha256').update(text, 'utf8').digest('hex');

// ---------- brief parsing (deterministic assist for the agent) ----------
const MONTHS = {
  ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5,
  jul: 6, ago: 7, sep: 8, set: 8, oct: 9, nov: 10, dic: 11,
};
function resolveDate(day, monthIndex, year) {
  const now = new Date();
  if (monthIndex != null) {
    let y = year || now.getFullYear();
    let d = new Date(Date.UTC(y, monthIndex, day));
    if (!year && d.getTime() < now.getTime() - 12 * 3600 * 1000) {
      y += 1;
      d = new Date(Date.UTC(y, monthIndex, day));
    }
    return d.toISOString().slice(0, 10);
  }
  let d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), day));
  if (d.getTime() < now.getTime() - 12 * 3600 * 1000) {
    d = new Date(Date.UTC(now.getFullYear(), now.getMonth() + 1, day));
  }
  return d.toISOString().slice(0, 10);
}
export function parseBrief(brief) {
  const text = String(brief || '').trim();
  const out = { brief: text, missing: [], warnings: [] };

  // price: "800 USDC", "1.200 dolares", "u$s 800", "por 800"
  const price =
    text.match(/(\d[\d.,]*)\s*(?:usdc|usd|u\$s|us\$|d[oó]lares|d[oó]lar|d[oó]ls)\b/i) ||
    text.match(/(?:usdc|usd|u\$s|us\$)\s*(\d[\d.,]*)/i) ||
    text.match(/\bpor\s+(?:unos\s+|unas\s+)?(\d[\d.,]*)/i);
  if (price) {
    out.price_usdc = price[1]
      .replace(/[.,]+$/, '')
      .replace(/\.(?=\d{3}\b)/g, '')
      .replace(',', '.');
  }
  else out.missing.push('price_usdc');

  // splits: "50/30/20" or "60% y 40%"
  let pcts = [];
  const chain = text.match(/\b(\d{1,3}(?:\s*\/\s*\d{1,3})+)\b/);
  if (chain) pcts = chain[1].split('/').map((n) => Number(n.trim()));
  else {
    const pctMatches = [...text.matchAll(/(\d{1,3})\s*%/g)].map((m) => Number(m[1]));
    if (pctMatches.length >= 2) pcts = pctMatches.slice(0, 5);
    else if (pctMatches.length === 1 && pctMatches[0] === 100) pcts = [100];
  }

  // collaborator names: the list after "con", e.g. "con la ilustradora" / "con Ana y Beto"
  const names = [];
  const withList = text.match(/\bcon\s+([^,.;]+)/i);
  if (withList) {
    for (const raw of withList[1].split(/\s+y\s+|\s*,\s*/)) {
      const name = raw.replace(/^(?:la|el|mi|nuestro|nuestra|los|las)\s+/i, '').trim();
      if (name && name.length <= 40 && !/^\d/.test(name)) names.push(name);
    }
  }

  if (pcts.length >= 1) {
    const total = pcts.reduce((a, b) => a + b, 0);
    const rest = 100 - total;
    // Names are taken from the end: in "60/40 con la ilustradora" the owner keeps the 60.
    const all = rest > 0 ? [rest, ...pcts] : [...pcts];
    const labels = all.map(() => null);
    for (let i = 0; i < Math.min(names.length, all.length); i++) {
      labels[all.length - 1 - i] = names[names.length - 1 - i];
    }
    out.splits = all.map((pct, i) => ({ label: labels[i] || (i === 0 ? 'owner' : `colaborador ${i + 1}`), pct }));
  } else out.missing.push('splits');

  // due date
  const iso = text.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/);
  const dm = text.match(/\b(?:entrego|entrega|entrego el|para el|el)\s+(\d{1,2})(?:\s+de\s+([a-záéíóú]{3,10}))?(?:\s+de\s+(20\d{2}))?/i);
  if (iso) out.due = iso[0];
  else if (dm) {
    const month = dm[2] ? MONTHS[dm[2].slice(0, 3).toLowerCase()] : undefined;
    out.due = resolveDate(Number(dm[1]), month, dm[3] ? Number(dm[3]) : undefined);
  } else out.missing.push('due');

  // client: "... a Cafe La Casona por 800" / "para Verde Estudio,"
  const client =
    text.match(/\b(?:a|para)\s+([A-ZÁÉÍÓÚÜÑ][\wÁÉÍÓÚÜÑáéíóúüñ&.'-]*(?:\s+[A-ZÁÉÍÓÚÜÑ0-9&][\wÁÉÍÓÚÜÑáéíóúüñ&.'-]*){0,5})\s*(?:por|,|\.|$)/) ||
    text.match(/\bcliente\s*:?\s*([A-Za-zÁÉÍÓÚÜÑáéíóúüñ][\w .&'-]{2,40})/i);
  if (client) out.client = client[1].trim();

  // deliverable: prefer the phrase right before the client name
  if (out.client) {
    const at = text.toLowerCase().indexOf(out.client.toLowerCase());
    if (at > 0) {
      let head = text.slice(0, at).trim()
        .replace(/\b(?:le\s+)?(?:hice|hicimos|hago|diseñ[eé]|diseñamos|arm[eé]|armamos|desarroll[eé]|escrib[ií]|ilustr[eé]|grab[eé]|edit[eé]|produje|maquet[eé])\s+/i, '')
        .replace(/^(?:la|el|un|una)\s+/i, '')
        .replace(/\s+(?:a|para)$/i, '')
        .trim();
      if (head.length >= 3 && head.length <= 80) out.deliverable = head;
    }
  }

  // fallback: "le hice la identidad visual a ...", "disene la campana para ..."
  const work =
    text.match(/\b(?:le\s+)?(?:hice|hicimos|hago|diseñ[eé]|diseñamos|arm[eé]|armamos|desarroll[eé]|escrib[ií]|ilustr[eé]|grab[eé]|edit[eé]|produje|maquet[eé])\s+(?:la\s+|el\s+|un\s+|una\s+)?([\wÁÉÍÓÚÜÑáéíóúüñ][\wÁÉÍÓÚÜÑáéíóúüñ ]{2,40}?)\s+(?:a|para)\s/i) ||
    text.match(/^\s*([\wÁÉÍÓÚÜÑáéíóúüñ][\wÁÉÍÓÚÜÑáéíóúüñ ]{2,40}?)\s+(?:para|de)\s/i);
  if (!out.deliverable && work) out.deliverable = work[1].trim();
  out.title = [out.deliverable, out.client].filter(Boolean).join(' - ') || undefined;
  if (!out.title) out.warnings.push('Sin titulo claro: escribi uno antes de crear la entrega.');
  return out;
}

// ---------- draft building ----------
export function buildDraft(input = {}) {
  const source = input.source === 'console' ? 'console' : 'agent';
  const brief = String(input.brief || '').trim();
  if (!brief) throw new Error('Falta el brief: contá qué trabajo hiciste.');

  const priceUsdc = String(input.price_usdc ?? '').trim();
  if (!priceUsdc) throw new Error('Falta el precio en USDC.');
  const priceStroops = usdcToStroops(priceUsdc);

  const rawSplits = Array.isArray(input.splits) ? input.splits : [];
  if (!rawSplits.length) throw new Error('Falta el reparto: al menos una persona que cobre.');
  let bpsList = rawSplits.map((s) => {
    if (s.bps != null) return Math.round(Number(s.bps));
    if (s.pct != null) return Math.round(Number(s.pct) * 100);
    throw new Error(`Parte del reparto sin bps ni pct: ${JSON.stringify(s)}`);
  });
  const sum = bpsList.reduce((a, b) => a + b, 0);
  if (sum !== BPS) {
    // If the caller gave percentages that add to 100 but rounding drifted, fix by giving the dust to the largest part.
    const drift = BPS - sum;
    if (Math.abs(drift) <= 4) {
      const idx = bpsList.indexOf(Math.max(...bpsList));
      bpsList[idx] += drift;
    } else {
      throw new Error(`El reparto suma ${(sum / 100).toFixed(0)}% y tiene que sumar 100%.`);
    }
  }
  const labels = rawSplits.map((s, i) => String(s.label || s.name || `parte ${i + 1}`).trim());
  const dupes = labels.filter((l, i) => labels.indexOf(l) !== i);
  if (dupes.length) throw new Error(`Hay una parte repetida en el reparto: ${[...new Set(dupes)].join(', ')}.`);

  const addresses = rawSplits
    .map((s, i) => addressFor(labels[i], s.address ? String(s.address).trim() : null))
    .filter(Boolean);
  const dupAddr = addresses.filter((a, i) => addresses.indexOf(a) !== i);
  if (dupAddr.length) {
    throw new Error(`Dos partes tienen la misma direccion (${[...new Set(dupAddr)].join(', ')}): el contrato pide una cuenta distinta por colaborador.`);
  }

  const splits = rawSplits.map((s, i) => {
    const amount = (BigInt(priceStroops) * BigInt(bpsList[i])) / BigInt(BPS);
    const address = addressFor(labels[i], s.address ? String(s.address).trim() : null);
    if (address && !/^[GC][A-Z2-7]{55}$/.test(address)) throw new Error(`Direccion Stellar invalida: ${address}`);
    return {
      label: labels[i],
      address,
      bps: bpsList[i],
      pct: Number((bpsList[i] / 100).toFixed(2)),
      amount_usdc: stroopsToUsdc(amount),
    };
  });

  const title = String(input.title || '').trim();
  if (!title) throw new Error('Falta el título de la entrega.');

  const metadata = {
    app: 'trato',
    version: 1,
    title,
    client: input.client ? String(input.client).trim() : null,
    deliverable: input.deliverable ? String(input.deliverable).trim() : null,
    due: input.due ? String(input.due).trim() : null,
    price_usdc: priceUsdc,
    splits: splits.map((s) => ({ label: s.label, pct: s.pct, amount_usdc: s.amount_usdc })),
    brief,
  };
  const metadataJson = canonical(metadata);
  const metadataHash = sha256hex(metadataJson);

  const warnings = [];
  if (!metadata.due) warnings.push('Sin fecha de entrega: el contrato no la exige, pero el cliente la va a querer.');
  else if (/^\d{4}-\d{2}-\d{2}$/.test(metadata.due) && metadata.due < new Date().toISOString().slice(0, 10)) {
    warnings.push('La fecha de entrega ya pasó: revisala antes de crear.');
  }
  if (!splits.some((s) => s.label === 'owner')) warnings.push('Ninguna parte del reparto se llama "owner".');
  if (splits.some((s) => !s.address)) warnings.push('Hay gente del reparto que todavía no tiene cuenta para cobrar: podés crearla igual, pero no van a poder recibir su parte hasta que la agregues.');

  const draft = {
    draft_id: `dft_${randomBytes(4).toString('hex')}`,
    created_at: new Date().toISOString(),
    source,
    status: 'draft',
    title,
    client: metadata.client,
    deliverable: metadata.deliverable,
    due: metadata.due,
    brief,
    price_usdc: priceUsdc,
    price_stroops: priceStroops,
    splits,
    metadata_json: metadataJson,
    metadata_hash: metadataHash,
    warnings,
  };
  return saveDraft(draft);
}

// ---------- chain ----------
function ownerKeypair() {
  let secret = process.env.TRATO_OWNER_SECRET;
  if (!secret) {
    try {
      const env = fs.readFileSync(path.join(STATE_DIR, 'owner.env'), 'utf8');
      secret = (env.match(/TRATO_OWNER_SECRET=(\S+)/) || [])[1];
    } catch {}
  }
  if (!secret) throw new Error('Falta TRATO_OWNER_SECRET (clave de testnet del owner). Ver openclaw/README.md.');
  if (!/^S[A-Z2-7]{55}$/.test(secret)) throw new Error('TRATO_OWNER_SECRET no parece una clave secreta Stellar.');
  return Keypair.fromSecret(secret);
}
export function ownerPublicKey() {
  return ownerKeypair().publicKey();
}
export function ownerAccount() {
  const kp = ownerKeypair();
  return { public_key: kp.publicKey(), network: NETWORK, contract_id: CONTRACT_ID };
}
async function tratoClient(publicKey) {
  return Client.from({
    contractId: CONTRACT_ID,
    networkPassphrase: NETWORK_PASSPHRASE,
    rpcUrl: RPC_URL,
    publicKey,
  });
}

export async function createDelivery(draftId, { confirm } = {}) {
  if (confirm !== true) {
    throw new Error('Falta confirm: true. Crear la entrega es una escritura on-chain y necesita confirmación explícita.');
  }
  if (NETWORK_PASSPHRASE !== Networks.TESTNET) throw new Error('Este build solo firma en testnet.');
  const draft = findDraft(draftId);
  if (!draft) throw new Error(`No existe ese borrador (${draftId}).`);
  if (draft.status === 'created') return { already: true, ...draft.result };
  const missing = draft.splits.filter((s) => !s.address).map((s) => s.label);
  if (missing.length) {
    throw new Error(`Todavía no tenemos la cuenta para cobrar de: ${missing.join(', ')}. Agregala en la pantalla o en .state/contacts.json.`);
  }

  const kp = ownerKeypair();
  try {
    return await submitCreate(draft, kp);
  } catch (err) {
    if (/insufficient|underfunded|tx_insufficient_balance|op_underfunded/i.test(err.message)) {
      throw new Error(`La cuenta que firma no tiene saldo para la comisión de red. Financiá ${kp.publicKey()} con el friendbot de testnet y volvé a intentar.`);
    }
    if (/timeout|timed out|ECONN|fetch failed/i.test(err.message)) {
      throw new Error('No pude hablar con la red en ese momento. La entrega no se creó; probá de nuevo en un rato.');
    }
    throw err;
  }
}

async function submitCreate(draft, kp) {
  const client = await tratoClient(kp.publicKey());
  const tx = await client.create_delivery({
    owner: kp.publicKey(),
    price: BigInt(draft.price_stroops),
    splits: draft.splits.map((s) => ({ collaborator: s.address, bps: s.bps })),
    metadata_hash: Buffer.from(draft.metadata_hash, 'hex'),
  });
  if (tx.simulation && tx.simulation.error) {
    throw new Error(`La simulación falló: ${JSON.stringify(tx.simulation.error).slice(0, 300)}`);
  }
  const sent = await tx.signAndSend({
    signTransaction: async (xdrBase64) => {
      const t = TransactionBuilder.fromXDR(xdrBase64, NETWORK_PASSPHRASE);
      t.sign(kp);
      return { signedTxXdr: t.toXDR(), signerAddress: kp.publicKey() };
    },
  });
  const status = sent.getTransactionResponse && sent.getTransactionResponse.status;
  if (status !== 'SUCCESS') {
    const hash = sent.sendTransactionResponse && sent.sendTransactionResponse.hash;
    throw new Error(`La transacción no confirmó (${status}). ${hash ? explorerTx(hash) : ''}`);
  }
  const hash = sent.sendTransactionResponse.hash;
  const result = {
    delivery_id: Number(unwrap(sent.result)),
    tx_hash: hash,
    ledger: sent.getTransactionResponse.ledger,
    explorer: explorerTx(hash),
    created_at: new Date().toISOString(),
  };

  const state = readState();
  const idx = state.drafts.findIndex((d) => d.draft_id === draft.draft_id);
  if (idx >= 0) state.drafts[idx] = { ...state.drafts[idx], status: 'created', result };
  state.deliveries = [{
    ...result,
    draft_id: draft.draft_id,
    title: draft.title,
    price_usdc: draft.price_usdc,
    split_labels: draft.splits.map((sp) => ({ label: sp.label, pct: sp.pct })),
  }, ...state.deliveries];
  writeState(state);
  return result;
}

function unwrap(res) {
  if (res && typeof res === 'object' && res.constructor && res.constructor.name === 'Ok') return res.value;
  if (res && typeof res === 'object' && res.constructor && res.constructor.name === 'Err') {
    throw new Error(`El contrato devolvió un error: ${JSON.stringify(res.error)}`);
  }
  return res;
}
const asString = (v) => (v && typeof v === 'object' && typeof v.toString === 'function' ? v.toString() : v);
function decodeDelivery(native) {
  const status = typeof native.status === 'string' ? native.status : (native.status && native.status.tag) || 'Desconocido';
  return {
    id: Number(native.id),
    owner: asString(native.owner),
    price_usdc: stroopsToUsdc(native.price),
    price_stroops: String(native.price),
    status,
    payer: native.payer ? asString(native.payer) : null,
    claimed_bps: Number(native.claimed_bps),
    claimed_count: Number(native.claimed_count),
    paid_out_usdc: stroopsToUsdc(native.paid_out),
    splits: (native.splits || []).map((s) => ({
      collaborator: asString(s.collaborator),
      bps: Number(s.bps),
      pct: Number(s.bps) / 100,
    })),
    metadata_hash: Buffer.from(native.metadata_hash).toString('hex'),
    created_at: new Date(Number(native.created_at) * 1000).toISOString(),
    paid_at: Number(native.paid_at) ? new Date(Number(native.paid_at) * 1000).toISOString() : null,
    closed_at: Number(native.closed_at) ? new Date(Number(native.closed_at) * 1000).toISOString() : null,
  };
}

export async function getDelivery(id) {
  const client = await tratoClient(ownerPublicKey());
  const tx = await client.get_delivery({ id: BigInt(Number(id)) });
  if (tx.simulation && tx.simulation.error) {
    throw new Error(`No pude leer la entrega ${id}: ${JSON.stringify(tx.simulation.error).slice(0, 300)}`);
  }
  return decodeDelivery(unwrap(tx.result));
}

export async function listByOwner(owner) {
  const client = await tratoClient(ownerPublicKey());
  const tx = await client.list_by({ owner });
  return (unwrap(tx.result) || []).map(Number);
}

// ---------- read-side helpers for the console ----------
const statusCache = new Map();
export async function deliveryStatus(id) {
  const hit = statusCache.get(Number(id));
  if (hit && Date.now() - hit.at < 30_000) return hit.data;
  const d = await getDelivery(id);
  const data = {
    id: d.id,
    status: d.status,
    price_usdc: d.price_usdc,
    claimed_bps: d.claimed_bps,
    claimed_count: d.claimed_count,
    paid_out_usdc: d.paid_out_usdc,
    payer: d.payer,
    created_at: d.created_at,
    splits: d.splits,
  };
  statusCache.set(Number(id), { at: Date.now(), data });
  return data;
}
