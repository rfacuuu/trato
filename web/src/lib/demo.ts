"use client";

/**
 * The demo ships with screens the model already wrote (src/lib/screens.json), so the page works
 * with no key and no server. Anyone who wants live generation can paste their own OpenUI Gateway
 * key: it stays in this browser's localStorage and never touches the repo.
 */
import screens from "./screens.json";

export type Screen = { id: string; prompt: string; hint: string; words: string[]; program: string };

export const SCREENS = screens as Screen[];

const KEY_STORAGE = "trato.openui.key";
const GATEWAY = "https://api.thesys.dev/v1";
const MODEL = "google/gemini-4-hydrogen-free";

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
    `note = Note("Esta página viene con las pantallas que el modelo ya escribió para los tres ejemplos de abajo. Para cualquier otra pregunta hace falta conectar tu propia key de OpenUI Gateway.", "warn")`,
    `steps = Steps("Qué podés hacer", ["Tocar uno de los tres ejemplos de arriba, que son pantallas generadas de verdad", "Conectar tu key de OpenUI Gateway con el botón Modelo, arriba a la derecha", "Leer el README del repo para regenerar estas pantallas con npm run screens"])`,
    `asked = Note("Preguntaste: ${question.replace(/["\\]/g, "").slice(0, 120)}", "info")`,
  ].join("\n");
}

/** Calls OpenUI Gateway straight from the browser with the visitor's own key. */
export async function generateLive(question: string, system: string): Promise<string> {
  const key = storedKey();
  if (!key) throw new Error("no key");

  const response = await fetch(`${GATEWAY}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.4,
      messages: [
        { role: "system", content: system },
        { role: "user", content: question },
      ],
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`${response.status}: ${detail.slice(0, 200)}`);
  }

  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
  return data.choices?.[0]?.message?.content ?? "";
}

/** Reveals a program in pieces so the renderer builds the screen up instead of popping it in. */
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
