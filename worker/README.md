# trato-gateway

A Cloudflare Worker in front of OpenUI Gateway, so the static Trato app can generate screens
without the API key ever reaching the browser.

```
browser (GitHub Pages)  ->  trato-gateway  ->  api.thesys.dev/v1/chat/completions        (THESYS_API_KEY)
                                          ->  api.fireworks.ai/inference/v1/chat/completions  (FIREWORKS_API_KEY)
```

Both keys live in the Worker as secrets. Routes: `POST /chat/completions` (OpenUI Gateway, the one the
screens use) and `POST /nexus/chat/completions` (Fireworks Nexus, `model: "auto"`).

What it enforces:

- **Origin allowlist**: only `https://rfacuuu.github.io` (plus localhost while developing) can call it.
- **Body cap** of 64 KB, at most 12 messages, 24k characters each.
- **Model allowlist** and a `max_tokens` cap, so a stranger cannot point it at an expensive model.
- **Rate limit**: 20 requests per minute per IP, best effort per isolate.
- Streaming is passed straight through, so the app still draws the screen as the model writes it.

## Deployed

Live at **https://trato-gateway.facundoromero.workers.dev** (Cloudflare account `582f82f1f1b3d53a687fa333001f48a0`).
The app at `docs/app` is built with `NEXT_PUBLIC_GATEWAY_PROXY` pointing there, so the browser never sees a key.

## Deploy

```bash
cd worker
npx wrangler deploy
npx wrangler secret put THESYS_API_KEY --name trato-gateway     # OpenUI Gateway key
npx wrangler secret put FIREWORKS_API_KEY --name trato-gateway  # Fireworks Nexus key
```

The key is created at https://console.thesys.dev/keys (name it `trato-web`) and lives in Instinct's
vault; it is never written to this repo.

Then build the app pointing at the Worker:

```bash
cd ../web
NEXT_PUBLIC_BASE_PATH=/trato/app NEXT_PUBLIC_GATEWAY_PROXY=https://trato-gateway.<account>.workers.dev npm run build
cp -r out/. ../docs/app/
```

With `NEXT_PUBLIC_GATEWAY_PROXY` set, the app sends every question to the Worker, which adds the key.
Without it, the app falls back to a key pasted in the browser, and then to the screens saved in
`web/src/lib/screens.json`.
