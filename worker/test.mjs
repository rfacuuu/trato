/**
 * Smoke test for the proxy, without deploying it: runs the Worker's fetch handler in Node.
 *
 *   THESYS_API_KEY=sk-th-... node worker/test.mjs
 */
import worker from "./src/index.js";

const key = process.env.THESYS_API_KEY;
if (!key) {
  console.error("set THESYS_API_KEY first");
  process.exit(1);
}

const env = {
  THESYS_API_KEY: key,
  ALLOWED_ORIGINS: "https://rfacuuu.github.io,http://localhost:3000",
  ALLOWED_MODELS: "google/gemini-4-hydrogen-free",
};
const body = JSON.stringify({
  model: "google/gemini-4-hydrogen-free",
  stream: true,
  messages: [
    { role: "system", content: "Answer with the single word: hola" },
    { role: "user", content: "Hola" },
  ],
});

function call(origin) {
  return worker.fetch(
    new Request("https://trato-gateway.example.workers.dev/chat/completions", {
      method: "POST",
      headers: { Origin: origin, "Content-Type": "application/json", "CF-Connecting-IP": "1.2.3.4" },
      body,
    }),
    env,
  );
}

const blocked = await call("https://evil.example");
console.log("blocked origin ->", blocked.status);

const preflight = await worker.fetch(
  new Request("https://trato-gateway.example.workers.dev/chat/completions", {
    method: "OPTIONS",
    headers: { Origin: "https://rfacuuu.github.io", "Access-Control-Request-Method": "POST" },
  }),
  env,
);
console.log("preflight ->", preflight.status, preflight.headers.get("access-control-allow-origin"));

const ok = await call("https://rfacuuu.github.io");
console.log("allowed origin ->", ok.status, ok.headers.get("content-type"), ok.headers.get("access-control-allow-origin"));
let text = "";
for await (const chunk of ok.body) text += new TextDecoder().decode(chunk);
console.log("streamed bytes:", text.length, "| first data line:", text.split("\n").find((l) => l.startsWith("data:"))?.slice(0, 80));
