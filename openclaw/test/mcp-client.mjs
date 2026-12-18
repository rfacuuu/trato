#!/usr/bin/env node
// Speaks MCP to trato-mcp.mjs exactly like an agent runtime does.
// Usage: node test/mcp-client.mjs [--create]
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
import fs from 'node:fs';

// Tests run against a throwaway state dir so they never touch real drafts.
if (!process.env.TRATO_STATE_DIR) {
  const state = '/tmp/trato-test-state';
  fs.rmSync(state, { recursive: true, force: true });
  fs.mkdirSync(state, { recursive: true });
  const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.state');
  for (const file of ['owner.env', 'contacts.json']) {
    if (fs.existsSync(path.join(src, file))) fs.copyFileSync(path.join(src, file), path.join(state, file));
  }
  process.env.TRATO_STATE_DIR = state;
}

const withCreate = process.argv.includes('--create');

const child = spawn(process.execPath, [path.join(HERE, '..', 'mcp', 'trato-mcp.mjs')], {
  stdio: ['pipe', 'pipe', 'inherit'],
});
const rl = createInterface({ input: child.stdout });
const waiters = new Map();
let nextId = 1;

rl.on('line', (line) => {
  const msg = JSON.parse(line);
  const resolve = waiters.get(msg.id);
  if (resolve) {
    waiters.delete(msg.id);
    resolve(msg);
  }
});

function call(method, params) {
  const id = nextId++;
  const payload = { jsonrpc: '2.0', id, method, params };
  child.stdin.write(`${JSON.stringify(payload)}\n`);
  return new Promise((resolve) => waiters.set(id, resolve));
}

async function tool(name, args = {}) {
  const res = await call('tools/call', { name, arguments: args });
  const content = res.result.content[0].text;
  if (res.result.isError) throw new Error(`${name}: ${content}`);
  return JSON.parse(content);
}

const brief = 'le hice la identidad visual a Café La Casona por 800 USDC, 60/40 con la ilustradora, entrego el 20';

await call('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'trato-smoke', version: '0.1.0' } });
child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`);

const tools = await call('tools/list');
console.log('tools:', tools.result.tools.map((t) => t.name).join(', '));

const parsed = await tool('trato_parse_brief', { brief });
console.log('parsed:', JSON.stringify({ price: parsed.price_usdc, splits: parsed.splits, due: parsed.due, client: parsed.client, missing: parsed.missing }));

const draft = await tool('trato_build_delivery', {
  brief,
  title: 'Identidad visual - Café La Casona',
  price_usdc: parsed.price_usdc,
  splits: parsed.splits,
  client: parsed.client,
  deliverable: parsed.deliverable,
  due: parsed.due,
});
console.log('draft:', JSON.stringify({ id: draft.draft_id, price: draft.price_usdc, hash: draft.metadata_hash, splits: draft.splits.map((s) => `${s.label} ${s.pct}% = ${s.amount_usdc} USDC`), warnings: draft.warnings }, null, 2));

if (withCreate) {
  const created = await tool('trato_create_delivery', { draft_id: draft.draft_id, confirm: true });
  console.log('created:', JSON.stringify(created, null, 2));
  const onchain = await tool('trato_get_delivery', { id: created.delivery_id });
  console.log('onchain:', JSON.stringify({ id: onchain.id, status: onchain.status, price: onchain.price_usdc, hash_matches: onchain.metadata_hash === draft.metadata_hash, splits: onchain.splits }, null, 2));
} else {
  const pending = await tool('trato_list_drafts');
  console.log('pending drafts:', pending.drafts.map((d) => d.draft_id).join(', '));
}

child.kill();
