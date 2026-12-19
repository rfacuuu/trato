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

## Quién puede firmar (`/sign`)

La cuenta **demo** es de jurados: es una cuenta de testnet descartable y firma para cualquiera que abra el sitio.

La cuenta **`mia`** es la de Facu y no alcanza con pedirla. Antes de firmar, el worker exige el header
`X-Trato-Owner` con la clave de dueño y la compara contra el secreto `TRATO_MI_CLAVE` en tiempo constante.
Sin esa clave responde 401 y no firma nada. La clave:

- vive como secreto del worker (`npx wrangler secret put TRATO_MI_CLAVE --name trato-gateway`), nunca en el repo ni en el bundle;
- la app la guarda solo en el navegador de Facu (`localStorage`, entrada `trato.claveDueno`) y la manda en ese header;
- se escribe una sola vez, desde el panel de perfil, y se puede borrar desde ahí mismo.

Si el secreto no está cargado, `/sign` responde 503 para esa cuenta en vez de firmar sin control.

## Operaciones de Proyectos (`POST /delivery/transaction`)

La sesión decide la cuenta. Proyectos envía una acción tipada (`create_delivery`, `pay`, `claim` o
`close`), nunca un XDR. El Worker construye la única operación, la prepara por RPC, firma con el
binding existente de esa cuenta y envía a Stellar testnet. `pay` exige el precio bruto mostrado al
confirmar; ni el pagador ni el colaborador pueden elegirse en el payload. La app espera la
confirmación de la red y muestra el hash, sin actualizar el estado de la entrega por adelantado.

El contrato no conoce los botones de entrega y aprobación editorial: son registros locales en ese
navegador. `pay` habilita `claim` inmediatamente; `close` requiere que todos hayan cobrado.

**Antes de publicar:** ejecutar `npm ci`, `npm test` y `npx wrangler deploy --dry-run` en `worker`;
verificar que `DEMO` apunta al KV existente `trato-demo-flag` y conservar variables y secretos
actuales. El configurador canónico de la app y este Worker es `web/src/lib/testnet.json`. Usa
`TST` de prueba. No confundirlo con los ejemplos históricos hechos con USDC de prueba.
