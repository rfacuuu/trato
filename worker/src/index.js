/**
 * trato-gateway: a thin proxy in front of OpenUI Gateway.
 *
 * The Trato app is a static site on GitHub Pages, so it has no server of its own. Calling Gateway
 * straight from the browser would put the API key in the page, where anyone could read it. This
 * Worker keeps the key in a secret and forwards only what the app needs:
 *
 *   POST /chat/completions  ->  https://api.thesys.dev/v1/chat/completions
 *
 * What it enforces: an Origin allowlist, a JSON body cap, a model allowlist, a max_tokens cap and a
 * small per-IP rate limit. Streaming responses are passed through untouched, so the app still
 * renders the screen as the model writes it.
 */

const UPSTREAM = "https://api.thesys.dev/v1/chat/completions";
const MAX_BODY_BYTES = 64 * 1024;
const MAX_MESSAGES = 12;
const MAX_CONTENT_CHARS = 24000;
const MAX_TOKENS_CAP = 2000;
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;

/** Per-isolate counters: a best-effort limit, not a global quota. */
const hits = new Map();

function list(value, fallback) {
  const items = String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return items.length ? items : fallback;
}

function cors(origin, allowed) {
  const headers = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  if (allowed.includes(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function fail(status, message, origin, allowed) {
  return new Response(JSON.stringify({ error: { message, type: "trato_gateway" } }), {
    status,
    headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

function limited(ip) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    hits.set(ip, { start: now, count: 1 });
    if (hits.size > 5000) hits.clear();
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") ?? "";
    const allowed = list(env.ALLOWED_ORIGINS, ["https://rfacuuu.github.io"]);
    const models = list(env.ALLOWED_MODELS, ["google/gemini-4-hydrogen-free"]);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors(origin, allowed) });
    }
    if (request.method !== "POST") return fail(405, "only POST", origin, allowed);

    const url = new URL(request.url);
    if (url.pathname !== "/chat/completions" && url.pathname !== "/v1/chat/completions") {
      return fail(404, "unknown route", origin, allowed);
    }
    if (!allowed.includes(origin)) return fail(403, "origin not allowed", origin, allowed);
    if (!env.THESYS_API_KEY) return fail(500, "THESYS_API_KEY is not set", origin, allowed);

    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    if (limited(ip)) return fail(429, "too many requests, wait a minute", origin, allowed);

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return fail(413, "body too large", origin, allowed);

    let payload;
    try {
      payload = JSON.parse(raw);
    } catch {
      return fail(400, "body is not JSON", origin, allowed);
    }

    const messages = Array.isArray(payload.messages) ? payload.messages.slice(-MAX_MESSAGES) : [];
    if (!messages.length) return fail(400, "no messages", origin, allowed);
    for (const message of messages) {
      if (typeof message?.content !== "string" || message.content.length > MAX_CONTENT_CHARS) {
        return fail(400, "message content is missing or too long", origin, allowed);
      }
      if (!["system", "user", "assistant"].includes(message.role)) {
        return fail(400, "unknown role", origin, allowed);
      }
    }

    const model = models.includes(payload.model) ? payload.model : models[0];
    const maxTokens = Math.min(Number(payload.max_tokens) || MAX_TOKENS_CAP, MAX_TOKENS_CAP);
    const temperature = Math.min(Math.max(Number(payload.temperature) || 0.4, 0), 1);

    const upstream = await fetch(UPSTREAM, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.THESYS_API_KEY}`,
        "Content-Type": "application/json",
        Accept: payload.stream ? "text/event-stream" : "application/json",
      },
      body: JSON.stringify({
        model,
        temperature,
        max_tokens: maxTokens,
        stream: Boolean(payload.stream),
        messages,
      }),
    });

    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        ...cors(origin, allowed),
        "Content-Type": upstream.headers.get("Content-Type") ?? "application/json",
        "Cache-Control": "no-store",
      },
    });
  },
};
