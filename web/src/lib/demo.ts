"use client";

/**
 * The app draws its screens with OpenUI Gateway.
 *
 * There are three ways it gets a model, in this order:
 *  1. A proxy (NEXT_PUBLIC_GATEWAY_PROXY, a Cloudflare Worker in front of Gateway): the key lives in the
 *     Worker and never reaches the browser, so anyone who opens the page gets a live screen.
 *  2. A key the visitor pastes with the "modelo" button: it stays in this browser's localStorage and is
 *     sent straight to Gateway, which allows browser calls.
 *  3. With neither, the screens the model already wrote (src/lib/screens.json), so the page still works.
 */
import screens from "./screens.json";

export type Screen = { id: string; prompt: string; hint: string; words: string[]; program: string };

export const SCREENS = screens as Screen[];

const KEY_STORAGE = "trato.openui.key";
const GATEWAY = process.env.NEXT_PUBLIC_GATEWAY ?? "https://api.thesys.dev/v1";
const PROXY = process.env.NEXT_PUBLIC_GATEWAY_PROXY ?? "";
export const MODEL = process.env.NEXT_PUBLIC_MODEL ?? "google/gemini-4-hydrogen-free";

/** True when the key lives in a proxy, so nobody has to paste one. */
export function hasProxy(): boolean {
  return Boolean(PROXY);
}

export function storedKey(): string {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(KEY_STORAGE) ?? "";
}

export function saveKey(key: string) {
  if (typeof window === "undefined") return;
  if (key.trim()) window.localStorage.setItem(KEY_STORAGE, key.trim());
  else window.localStorage.removeItem(KEY_STORAGE);
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Best pre-built screen for this question, by how many of its words appear. */
export function match(question: string): Screen {
  const text = normalize(question);
  let best = SCREENS[0];
  let bestScore = 0;
  for (const screen of SCREENS) {
    const score = screen.words.reduce((total, word) => (text.includes(normalize(word)) ? total + 1 : total), 0);
    if (score > bestScore) {
      best = screen;
      bestScore = score;
    }
  }
  return best;
}

export function fallbackScreen(question: string): string {
  return [
    `root = Sheet("Todavía no tengo esa pantalla", [note, steps], "Demo sin modelo conectado", "demo")`,
    `note = Note("Esta página viene con las pantallas que el modelo ya escribió para los tres ejemplos de abajo. Para cualquier otra pregunta hace falta conectar el modelo.", "warn")`,
    `steps = Steps("Qué podés hacer", ["Tocar uno de los tres ejemplos de arriba, que son pantallas generadas de verdad", "Conectar tu key de OpenUI Gateway con el botón Modelo, arriba a la derecha", "Leer el README del repo para regenerar estas pantallas con npm run screens"])`,
    `asked = Note("Preguntaste: ${question.replace(/["\\]/g, "").slice(0, 120)}", "info")`,
  ].join("\n");
}

function endpoint(): string {
  return PROXY ? `${PROXY.replace(/\/+$/, "")}/chat/completions` : `${GATEWAY.replace(/\/+$/, "")}/chat/completions`;
}

function headers(): Record<string, string> {
  const base: Record<string, string> = { "Content-Type": "application/json" };
  // Behind the proxy the key stays on the server: the browser never sees it.
  if (!PROXY) base.Authorization = `Bearer ${storedKey()}`;
  return base;
}

function body(question: string, system: string, stream: boolean) {
  return JSON.stringify({
    model: MODEL,
    temperature: 0.4,
    stream,
    messages: [
      { role: "system", content: system },
      { role: "user", content: question },
    ],
  });
}

function readDelta(payload: string): string {
  try {
    const json = JSON.parse(payload) as {
      choices?: Array<{ delta?: { content?: string | null }; message?: { content?: string | null } }>;
    };
    return json.choices?.[0]?.delta?.content ?? json.choices?.[0]?.message?.content ?? "";
  } catch {
    return "";
  }
}

/** Asks Gateway for the screen and calls onDelta with the OpenUI Lang as it arrives. */
export async function generateLive(
  question: string,
  system: string,
  onDelta?: (soFar: string) => void,
): Promise<string> {
  if (!PROXY && !storedKey()) throw new Error("no key");

  const response = await fetch(endpoint(), {
    method: "POST",
    headers: headers(),
    body: body(question, system, true),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`${response.status}: ${detail.slice(0, 200)}`);
  }

  const type = response.headers.get("content-type") ?? "";
  if (!response.body || !type.includes("text/event-stream")) {
    const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const full = data.choices?.[0]?.message?.content ?? "";
    if (full) onDelta?.(full);
    return full;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let acc = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let newline = buffer.indexOf("\n");
    while (newline >= 0) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (line.startsWith("data:")) {
        const payload = line.slice(5).trim();
        if (payload && payload !== "[DONE]") {
          const delta = readDelta(payload);
          if (delta) {
            acc += delta;
            onDelta?.(acc);
          }
        }
      }
      newline = buffer.indexOf("\n");
    }
  }
  return acc;
}

/** Reveals a program in pieces, for the screens that ship in the repo. */
export async function play(text: string, onChunk: (soFar: string) => void) {
  let index = 0;
  let acc = "";
  while (index < text.length) {
    const step = 16 + Math.floor(Math.random() * 26);
    acc += text.slice(index, index + step);
    index += step;
    onChunk(acc);
    await new Promise((resolve) => setTimeout(resolve, 12));
  }
}
