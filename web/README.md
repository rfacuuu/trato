# Trato — the deal draws its own screen

An escrow for creative work on Stellar, with OpenUI as its interface. You describe the deal in your own words and the model answers with the screen for it: price, split, terms, and the exact contract call that puts it on chain. Nothing is a fixed form.

Built for **Burn The Chat** (OpenUI buildathon, Dec 2026), on top of the [Trato contract](https://github.com/rfacuuu/trato) that already runs on Stellar testnet.

- Live app contract (TST de prueba): [`CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E`](https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E)
- Demo page of the contract: https://rfacuuu.github.io/trato/

## What OpenUI does here

OpenUI is not decoration in this app. The answer **is** the interface, and the model composes it from a library written for this domain:

| Component | What it draws |
| --- | --- |
| `Sheet` | the screen: title, badge, blocks, buttons |
| `Money` | the headline amount (price, in escrow, paid out) |
| `Split` + `Share` | who gets what, with the bar drawn from the percentages |
| `Facts` + `Row` | terms, timestamps, addresses, the metadata hash |
| `Steps` | what has to happen next, in order |
| `Call` | the exact Stellar call: function, contract, arguments in stroops and basis points, with a copy button |
| `Actions` + `Button` | taps that continue the conversation, open the explorer or copy |

The same delivery becomes a different screen depending on the question: a **draft sheet** when you describe a deal that does not exist yet, the **live delivery** when you ask how it is going, a **re-split** when the scope changes. All of them end in the call the contract needs.

## Where the data comes from

Nothing on screen is invented by the model. Before every request the server reads `get_delivery(1)` from the Trato contract over Soroban RPC (`simulateTransaction`, read-only, nothing signed) and hands the model that JSON as `DATA`. The prompt tells the model it may only state values that appear there. If the RPC fails, the model is told to say so instead of guessing.

Money is stored on chain as integer stroops with 7 decimals; the model is taught `1500000000 -> 150.00 USDC` and `10000 bps = 100%`, so the sheet and the contract agree.

## Run it

```bash
npm install
cp .env.example .env      # then add THESYS_API_KEY
npm run dev               # http://localhost:3000
```

Get a free key in a minute at https://console.thesys.dev/keys/create?from=agent (free plan: 3,000 calls a month, some models at no token cost), or run `npx @openuidev/cli@latest generate-api-key` from the project folder.

Without a key the app falls back to a keyless public model. It works, but it allows one request at a time and does not stream, so it is only meant for a quick look.

Useful commands:

```bash
npm run generate     # rebuild src/generated/spec.json from the component library
npm run typecheck
npm run build
```

Open `/preview` to see the component library rendered from hand-written OpenUI Lang, with no model in the loop.

## How it is put together

```
src/components/deal/index.tsx   the component library (schemas + renderers)
src/lib/library.ts              createLibrary: root Sheet, the Copy action
src/lib/prompt-options.ts       the rules and the two examples the model learns from
src/app/api/chat/route.ts       reads the chain, builds the prompt, streams the answer
src/lib/trato.ts                Soroban read: get_delivery -> JSON for the prompt
src/components/shell.tsx        the conversation, the renderer, the actions
src/app/globals.css             the design system
```

The provider is whatever is in `.env`: OpenUI Gateway by default, or any OpenAI-compatible endpoint through `MODEL_BASE_URL`. The route streams `text/plain` and the browser renders each OpenUI Lang chunk as it lands, so the sheet builds up in front of you.

## Status

Testnet only, read-only: the app prepares and copies the call, it does not sign it. The wallet is the next step of the product, not part of this build.

MIT.
