# AGENTS.md

Guía para agentes de código que trabajen en Trato. Está en inglés porque la mayoría de las
herramientas lo leen así; el producto y los comentarios del código están en español rioplatense.

## What this repo is

Escrow for creative work on Stellar testnet. A Soroban contract holds the client's payment and pays
each collaborator their share. Three pieces:

| Path | What | Stack |
| --- | --- | --- |
| `contracts/trato` | The escrow contract | Rust, Soroban SDK |
| `contracts/vault` | The express-challenge vault (separate, unrelated) | Rust, Soroban SDK |
| `web/` | The app | Next.js 16 static export, React 19, `@stellar/stellar-sdk` |
| `worker/` | Gateway: model proxy, login, signing, API, webhooks, FX rate | Cloudflare Workers, KV |
| `docs/` | GitHub Pages root: `docs/app` is the exported app | static |

The app is **fully static**: there is no server of its own. Anything that needs a secret (session
tokens, signing, provider keys) goes through the worker.

## Commands

```bash
# app
cd web && npm ci && sh scripts/build.sh      # builds web/out with the Pages base path
npx tsc --noEmit                              # typecheck

# worker
cd worker && npm ci && npm test               # node:test suites
npx wrangler deploy                           # needs CLOUDFLARE_API_TOKEN

# contract
cargo test && stellar contract build
```

To publish the app, copy `web/out/` over `docs/app/` and push `main`: Pages serves `docs/`.

## Conventions

- Comments and UI copy are Spanish (voseo). Keep them short and concrete; explain *why*, not *what*.
- No new runtime dependencies without a reason: the bundle is served from Pages.
- Reads go straight to Soroban RPC from the browser. Writes are signed by the worker, which holds
  the demo keys; the browser never sees a secret key.
- Every state-changing call is one signed transaction. The contract is the source of truth: the UI
  re-reads it instead of trusting local state.
- Money is stroops (`bigint`) until it is formatted for display. Never mix floats into amounts.
- `web/src/lib/testnet.json` is the single place with the contract id, token and demo addresses.

## Don't break the demo

- The contract is deployed and the app reads it live. Do not change `contracts/trato` semantics
  without deploying a new instance and updating `testnet.json`.
- `Idempotency-Key` on `POST /delivery/transaction` is what makes a retry safe. Keep it.
- The judge account (`demo`) only logs in while the jury switch is open; the owner toggles it.
- Test with `npm test`, `tsc --noEmit` and a local build before pushing. If a flow cannot be
  verified, do not publish it.

## Where things are

- `web/src/app/proyectos/page.tsx` — the workspace: list, detail, create, pay, claim, batch claim.
- `web/src/lib/trato.ts` — every read from the chain, including the public reputation.
- `web/src/lib/delivery-actions.ts` — the one write path (worker signs) and the idempotency key.
- `web/src/lib/lote.ts` — batch claim sequencing, no React and no network.
- `worker/src/delivery.js` — operation building, pre-checks, submit, wait, reads.
- `worker/src/idempotency.js`, `worker/src/webhooks.js`, `worker/src/rates.js` — the small pieces.
- `docs/API.md` — the public API and webhook contract.

## Stellar Hacks: Full Orbit (closes 29 Dec 2026)

- What the jury reads: the *Full Orbit* section of `README.md`, the live demo, and `docs/demo-testnet.md` with the on-chain hashes.
- `./run.sh` runs `cargo test --workspace` and serves the static app on localhost; `./run.sh test` only the tests; `./run.sh build` the contract wasm.
- `tag v1.0.0` is the snapshot Build Your Bridge evaluated. Do not move or delete it: new work lands after it.
- The deployed contracts are not replaced. A change that needs different contract behaviour is a new deployment alongside the ones linked in `web/src/lib/testnet.json` and the README, never a redeploy over them.
- A public payment link is additive too: the existing delivery flow stays as it is.

## Wallets and the test token

Neither Varial (ex Freighter) nor Albedo signs a `ChangeTrust` operation from a web page; both answer "transaction contains unsupported operation type: OperationTypeChangeTrust". No page may create the trustline for the person.

- `docs/cobrar.html` checks the account's trustline through Horizon before signing anything. If the token is missing it shows the code `TST` and the full issuer with a copy button, asks the person to add it in their wallet once (Add token), and offers a retry. Only then does it sign, and it signs the `claim` alone.
- `docs/pagar.html` follows the same rule: it reads the balance and tells the payer what is missing, but never signs a trustline.
- Verified on 28/12 with a wallet we do not control: trustline, claim and payment, with the three hashes in the README.

## Before submitting (pre-flight)

- **The jury switch has to be open.** The demo login is a KV flag (`demo_activo`) that the owner toggles from the panel; while it is closed the gateway answers "invalid credentials" to `/demo` and a judge cannot get past the entry screen. Check it with `curl -X POST -H 'Origin: https://rfacuuu.github.io' https://trato-gateway.facundoromero.workers.dev/demo` — a token means open.
- The public payment link and the receipt are `docs/pagar.html` and `docs/recibo.html`, outside the Next export: they ship by editing the file, no build step.

## Running the openclaw tests

```bash
cd openclaw && npm ci && npm test
```

Both suites (the MCP server and the console) run from a throwaway state dir. A clean clone has no
`.state/owner.env` because it is gitignored, so the suites generate a throwaway Stellar account and
fund it with Friendbot when they need to read the chain. Without network, set
`TRATO_TEST_NO_CHAIN=1` and the two chain tests are skipped with a clear message instead of failing:
the rest of the matrix runs the same.
