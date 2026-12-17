#!/usr/bin/env node
// Trato MCP server (stdio). Exposes the Trato delivery workflow as agent tools:
// brief -> validated draft -> Soroban testnet transaction.
import { createInterface } from 'node:readline';
import {
  buildDraft, createDelivery, getDelivery, listByOwner, ownerAccount,
  parseBrief, pendingDrafts, readState, CONTRACT_ID, NETWORK,
} from '../lib/trato.mjs';

const SERVER = { name: 'trato-mcp', version: '0.1.0' };
const PROTOCOL = '2024-11-05';

const TOOLS = [
  {
    name: 'trato_parse_brief',
    annotations: { readOnlyHint: true, openWorldHint: false },
    description:
      'Extrae de un brief en lenguaje natural el monto en USDC, el reparto en porcentajes, el cliente, la fecha de entrega y el trabajo. Devuelve tambien que datos faltan. Deterministico: no inventa numeros, si no lo encuentra lo lista en missing.',
    inputSchema: {
      type: 'object',
      properties: { brief: { type: 'string', description: 'El brief tal como lo escribio la persona.' } },
      required: ['brief'],
    },
  },
  {
    name: 'trato_build_delivery',
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
    description:
      'Arma y valida un borrador de entrega de Trato con los datos ya confirmados: precio en USDC, reparto en bps o porcentajes (tiene que sumar 100%), titulo, cliente, vencimiento. Calcula el metadata_hash y lo deja en la bandeja para que la persona lo apruebe. No escribe on-chain.',
    inputSchema: {
      type: 'object',
      properties: {
        brief: { type: 'string' },
        title: { type: 'string', description: 'Nombre corto de la entrega, por ejemplo "Identidad visual - Cafe La Casona".' },
        price_usdc: { type: 'string', description: 'Monto total en USDC, por ejemplo "800".' },
        splits: {
          type: 'array',
          description: 'Reparto entre quienes hicieron el trabajo. Cada parte suma al 100%.',
          items: {
            type: 'object',
            properties: {
              label: { type: 'string', description: 'Nombre o rol, por ejemplo "owner" o "ilustradora".' },
              pct: { type: 'number', description: 'Porcentaje, por ejemplo 60.' },
              bps: { type: 'number', description: 'Basis points, alternativa a pct (6000 = 60%).' },
              address: { type: 'string', description: 'Direccion Stellar G... si la tenes; si no, se busca en contacts.json.' },
            },
            required: ['label'],
          },
        },
        client: { type: 'string' },
        deliverable: { type: 'string' },
        due: { type: 'string', description: 'Fecha de entrega, YYYY-MM-DD.' },
      },
      required: ['brief', 'title', 'price_usdc', 'splits'],
    },
  },
  {
    name: 'trato_list_drafts',
    annotations: { readOnlyHint: true, openWorldHint: false },
    description: 'Lista los borradores de entrega que todavia no se crearon on-chain, con su draft_id, montos y warnings.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'trato_create_delivery',
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    description:
      'Crea la entrega on-chain en el contrato de Trato en testnet a partir de un draft_id aprobado. Firma con la clave del owner que vive en el entorno local. Requiere confirm: true: solo se llama cuando la persona aprobo explicitamente ese borrador.',
    inputSchema: {
      type: 'object',
      properties: {
        draft_id: { type: 'string' },
        confirm: { type: 'boolean', description: 'true solo si la persona aprobo este borrador.' },
      },
      required: ['draft_id', 'confirm'],
    },
  },
  {
    name: 'trato_get_delivery',
    annotations: { readOnlyHint: true, openWorldHint: true },
    description: 'Lee una entrega del contrato de Trato en testnet: estado, precio, reparto, quien pago y que se cobro.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'number', description: 'Id de la entrega.' } },
      required: ['id'],
    },
  },
  {
    name: 'trato_list_by_owner',
    annotations: { readOnlyHint: true, openWorldHint: true },
    description: 'Lista los ids de las entregas creadas por un owner. Sin argumentos usa el owner local.',
    inputSchema: {
      type: 'object',
      properties: { owner: { type: 'string', description: 'Direccion Stellar del owner. Opcional.' } },
    },
  },
];

const HANDLERS = {
  trato_parse_brief: (args) => parseBrief(args.brief),
  trato_build_delivery: (args) => buildDraft({ ...args, source: 'agent' }),
  trato_list_drafts: () => ({ drafts: pendingDrafts() }),
  trato_create_delivery: (args) => createDelivery(args.draft_id, { confirm: args.confirm === true }),
  trato_get_delivery: (args) => getDelivery(args.id),
  trato_list_by_owner: async (args) => {
    const account = ownerAccount();
    const owner = args.owner || account.public_key;
    return { owner, delivery_ids: await listByOwner(owner) };
  },
};

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

async function handle(msg) {
  const { id, method, params } = msg;
  const isNotification = id === undefined || id === null;
  try {
    if (method === 'initialize') {
      return send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: (params && params.protocolVersion) || PROTOCOL,
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER,
          instructions:
            'Trato: escrow de trabajo creativo en Stellar. Flujo: trato_parse_brief -> confirmar con la persona -> trato_build_delivery -> aprobacion -> trato_create_delivery.',
        },
      });
    }
    if (method === 'notifications/initialized' || isNotification) return;
    if (method === 'ping') return send({ jsonrpc: '2.0', id, result: {} });
    if (method === 'tools/list') return send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    if (method === 'tools/call') {
      const name = params && params.name;
      const args = (params && params.arguments) || {};
      const handler = HANDLERS[name];
      if (!handler) {
        return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: `Herramienta desconocida: ${name}` }], isError: true } });
      }
      const result = await handler(args);
      const meta = { tool: name, contract_id: CONTRACT_ID, network: NETWORK };
      return send({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(result, (k, v) => (typeof v === 'bigint' ? v.toString() : v), 2) }],
          structuredContent: { ...meta, result },
          isError: false,
        },
      });
    }
    if (method === 'resources/list') return send({ jsonrpc: '2.0', id, result: { resources: [] } });
    return send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Metodo no soportado: ${method}` } });
  } catch (err) {
    return send({
      jsonrpc: '2.0',
      id,
      result: { content: [{ type: 'text', text: `Error: ${err.message}` }], isError: true },
    });
  }
}

const rl = createInterface({ input: process.stdin, terminal: false });
rl.on('line', (line) => {
  const text = line.trim();
  if (!text) return;
  let msg;
  try {
    msg = JSON.parse(text);
  } catch {
    return send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON invalido' } });
  }
  handle(msg);
});
process.stderr.write(`trato-mcp listo (${NETWORK}, ${CONTRACT_ID})\n`);
