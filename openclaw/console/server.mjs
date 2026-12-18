#!/usr/bin/env node
// Local console: the approval surface for Trato deliveries built by the OpenClaw agent.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDraft, contacts, createDelivery, deliveryStatus, getDelivery, ownerAccount,
  parseBrief, readState, saveContact, CONTRACT_ID, NETWORK,
} from '../lib/trato.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4173);
const STATUS_LOOKBACK = 5; // how many recent deliveries get a live status

const json = (res, code, body) => {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(body, (k, v) => (typeof v === 'bigint' ? v.toString() : v)));
};

async function snapshot() {
  const state = readState();
  let owner = null;
  try {
    owner = ownerAccount();
  } catch (err) {
    owner = { error: err.message };
  }
  const deliveries = await Promise.all(
    state.deliveries.slice(0, STATUS_LOOKBACK).map(async (d) => {
      try {
        const live = await deliveryStatus(d.delivery_id);
        return { ...d, ...live };
      } catch (err) {
        return { ...d, status_error: err.message };
      }
    }),
  );
  const contactMap = contacts();
  return {
    owner,
    contract_id: CONTRACT_ID,
    network: NETWORK,
    drafts: state.drafts.filter((d) => d.status !== 'created').slice(0, 12),
    deliveries: [...deliveries, ...state.deliveries.slice(STATUS_LOOKBACK, 12)],
    contacts: Object.keys(contactMap).length,
    contacts_map: contactMap,
  };
}

async function readBody(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
      const html = fs.readFileSync(path.join(HERE, 'public', 'index.html'));
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
      return res.end(html);
    }
    if (req.method === 'GET' && url.pathname === '/api/state') return json(res, 200, await snapshot());
    if (req.method === 'GET' && url.pathname.startsWith('/api/delivery/')) {
      const id = Number(url.pathname.split('/').pop());
      return json(res, 200, await deliveryStatus(id));
    }
    if (req.method === 'GET' && url.pathname === '/api/contacts') return json(res, 200, contacts());
    if (req.method === 'POST' && url.pathname === '/api/contacts') {
      const body = await readBody(req);
      return json(res, 200, saveContact(body.label, body.address));
    }
    if (req.method === 'POST' && url.pathname === '/api/parse') {
      const body = await readBody(req);
      return json(res, 200, parseBrief(body.brief));
    }
    if (req.method === 'POST' && url.pathname === '/api/build') {
      const body = await readBody(req);
      return json(res, 200, buildDraft({ ...body, source: body.source === 'agent' ? 'agent' : 'console' }));
    }
    if (req.method === 'POST' && url.pathname === '/api/create') {
      const body = await readBody(req);
      return json(res, 200, await createDelivery(body.draft_id, { confirm: true }));
    }
    return json(res, 404, { error: 'no encontrado' });
  } catch (err) {
    return json(res, 400, { error: err.message });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  process.stdout.write(`Trato console en http://127.0.0.1:${PORT}\n`);
});
