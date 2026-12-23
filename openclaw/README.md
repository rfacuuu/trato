# Trato + OpenClaw

Trato is an escrow for creative work on Stellar. This folder makes it usable from a chat: you describe the job in one sentence, an OpenClaw agent turns it into a delivery (price, split, metadata hash) and, once you say yes, signs `create_delivery` on Soroban testnet.

```
chat (OpenClaw)  ──►  trato-mcp (6 tools)  ──►  lib/trato.mjs  ──►  Trato contract (testnet)
                            │
console (web, 127.0.0.1:4173) ─┘  same drafts, same create button
```

![Trato console](https://github.com/rfacuuu/trato/raw/main/docs/openclaw-console.png)

## What is in here

| Path | What it is |
| --- | --- |
| `skills/trato-delivery/SKILL.md` | The OpenClaw skill: when to use the tools, the approval workflow, the rules. |
| `mcp/trato-mcp.mjs` | MCP server over stdio. Six tools: parse, build, list drafts, create, get, list by owner. |
| `lib/trato.mjs` | Shared core: brief parsing, USDC/stroops and percent/bps conversion, canonical metadata + sha256, Soroban calls. |
| `console/` | Local web screen where the person types the brief, sees the delivery and presses "Crear entrega". |
| `test/mcp-client.mjs` | Speaks MCP to the server the way an agent does, so you can check the tools without a model. |

## Try it in two minutes

```bash
cd openclaw && npm install
node test/mcp-client.mjs     # parses a brief and builds the draft, printing what the person would see
npm run console              # open http://127.0.0.1:4173 on a phone-sized window
```

The console needs an owner key only when you press "Crear entrega"; parsing and building work without one.

## Requirements

- Node 20 or newer (`node -v`).
- A Stellar testnet key for the owner (the account that creates deliveries). Fund it with friendbot, never use a real key.
- OpenClaw, if you want the chat path: https://docs.openclaw.ai/

## Setup

```bash
cd openclaw
npm install

# a throwaway testnet identity for the owner
node -e 'import("@stellar/stellar-sdk").then(({Keypair})=>console.log(Keypair.random().secret()))'
# put it in .state/owner.env, chmod 600, and fund the public key:
#   curl "https://friendbot.stellar.org/?addr=<PUBLIC_KEY>"
mkdir -p .state && printf 'TRATO_OWNER_SECRET=S...\n' > .state/owner.env && chmod 600 .state/owner.env

# collaborator addresses by label (owner, designer, ilustradora, ...)
cat .state/contacts.json
```

Environment variables (all optional except the secret):

| Variable | Default |
| --- | --- |
| `TRATO_OWNER_SECRET` | read from `.state/owner.env` |
| `TRATO_CONTRACT_ID` | `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` (el contrato activo del demo; el despliegue anterior, en USDC, quedó como histórico en el README del repo) |
| `TRATO_RPC_URL` | `https://soroban-testnet.stellar.org` |
| `TRATO_STATE_DIR` | `openclaw/.state` |

## Use it from OpenClaw

Save the MCP server and install the skill:

```bash
openclaw mcp add trato \
  --command node \
  --arg "$PWD/mcp/trato-mcp.mjs" \
  --cwd "$PWD" \
  --env TRATO_STATE_DIR="$PWD/.state" \
  --env TRATO_OWNER_SECRET="$TRATO_OWNER_SECRET"

openclaw mcp probe trato          # should list 6 tools
openclaw skills install ./skills/trato-delivery --as trato-delivery
```

Then in chat:

> le hice la identidad visual a Café La Casona por 800 USDC, 60/40 con la ilustradora, entrego el 20

The agent parses the brief, asks for anything missing, builds the draft, shows the card, and only after your yes calls `trato_create_delivery`.

Verified with OpenClaw 2026.12.14: `openclaw mcp probe trato` reports 6 tools with no safety-annotation warnings, and `openclaw skills install` loads `trato-delivery` as eligible.

## Use it from the console

```bash
npm run console        # http://127.0.0.1:4173
```

The console reads the same `.state/state.json`. A draft the agent built opens as the main screen with the badge "del agente"; pressing "Crear entrega" signs the same transaction the agent would.

Two things worth knowing:

- **Unresolved collaborators.** If a name in the split has no wallet address yet, the card says "sin dirección" and "Corregir" opens a field to paste one. It is saved to `.state/contacts.json`, so the next brief with the same name resolves by itself.
- **Following a delivery.** Tap any row under "Entregas" to open it: the state read live from the contract ("Esperando el pago", "Pagada", "Cerrada", "Devuelta"), each share with its amount, and how many collaborators already claimed. The last five rows refresh every 30 seconds.

## Tests

`npm test` runs both suites: the MCP tool matrix and the console HTTP API.

`npm run test:mcp` starts the MCP server and speaks to it the way an agent runtime does. 15 checks:

- the tool list, and that `trato_create_delivery` is annotated as a write
- brief parsing on three phrasings (60/40, 50/30/20 with two names, a date with a month name), and that it reports what is missing instead of guessing
- splits converted to basis points with the amount each person receives, and the deterministic metadata hash
- the error paths: a split that does not sum 100, a duplicated share, an invalid price, a missing wallet address, `create_delivery` without `confirm`, an unknown draft id
- reading a delivery back from the contract and listing ids by owner

It needs a funded owner key but writes nothing on chain.

`npm run test:console` boots the console server on port 4199 against a throwaway state directory and checks 10 behaviours: the state snapshot, parsing, building a draft, a split that does not sum 100, malformed JSON not taking the server down, saving a collaborator address and the next build resolving it, an invalid address, the contacts map, reading a delivery from the contract, and a 404. It never touches your real drafts.

`npm run test:chain` adds one real delivery of 1 USDC and checks that the hash stored on chain matches the one computed before signing. Run it after any change to the contract call.

`npm run smoke` is the short version: parse, build, and optionally create, printing what a person would see.

## Tool reference

| Tool | Input | Output |
| --- | --- | --- |
| `trato_parse_brief` | `brief` | `price_usdc`, `splits[{label,pct}]`, `client`, `deliverable`, `due`, `title`, `missing[]` |
| `trato_build_delivery` | `brief`, `title`, `price_usdc`, `splits[{label,pct|bps,address?}]`, `client?`, `deliverable?`, `due?` | `draft_id`, `price_stroops`, `splits[{label,address,bps,pct,amount_usdc}]`, `metadata_json`, `metadata_hash`, `warnings[]` |
| `trato_list_drafts` | none | `drafts[]` not yet created on chain |
| `trato_create_delivery` | `draft_id`, `confirm: true` | `delivery_id`, `tx_hash`, `ledger`, `explorer` |
| `trato_get_delivery` | `id` | on-chain state: `status`, `price_usdc`, `splits`, `claimed_bps`, `payer` |
| `trato_list_by_owner` | `owner?` | `owner`, `delivery_ids[]` |

## When something goes wrong

| Symptom | Cause | Fix |
| --- | --- | --- |
| `Falta TRATO_OWNER_SECRET` | no key configured | set the env var or write `.state/owner.env` |
| `Sin direccion Stellar para: X` | that label is not in `.state/contacts.json` | add it, or pass `address` in the split |
| `Los splits suman N bps` | percentages do not add to 100 | fix the split; the tool will not adjust it for you |
| `La transaccion no confirmo` | testnet congestion or a rejected simulation | read the error; the tx hash is in the message |
| The console shows no drafts | the MCP server and the console point at different state | give both the same `TRATO_STATE_DIR` |

## What is not tested yet

- **The paid and closed states.** Creating a delivery is covered end to end. Paying it needs USDC from the client's account, and the test USDC on this deployment was issued by a key that is not in the repo, so `Paid` and `Closed` are only covered by the contract's own Rust tests, not by the console. The console reads the state from the contract either way; the mapping lives in one table in `console/public/index.html`.
- **A model-driven turn.** Run for real on 23 Dec 2026 with OpenClaw 2026.12.18 and a Fireworks router (`glm-5p3-fast`) as the model. Three turns in one session: the brief in Spanish, `dale, creala`, and a follow-up question. The model called `trato_parse_brief` and `trato_build_delivery`, showed the card, waited for the yes, called `trato_create_delivery` and read the delivery back. Delivery 31 on testnet, tx `a256d070121708157ee95b8a0c9bbdd748185cb62385bb3b25d0ff2a16050967`. It also caught that "20 de diciembre" had already passed and asked before using 2027. How to configure it is in [Running it with a model](#running-it-with-a-model).

## Running it with a model

The MCP server and the skill are the whole integration; the model is whatever you configure. This is the setup that ran the demo:

```bash
# any OpenAI-compatible endpoint works; this one is Fireworks
export FIREWORKS_API_KEY=...            # never commit it
openclaw config set models.providers.fireworks '{
  "baseUrl": "https://api.fireworks.ai/inference/v1",
  "api": "openai-completions",
  "apiKey": "${FIREWORKS_API_KEY}",
  "models": [{ "id": "accounts/fireworks/routers/glm-5p3-fast", "name": "GLM 5.3 Fast",
               "input": ["text"], "contextWindow": 256000, "maxTokens": 16000,
               "responseModelEquivalent": true }]
}' --strict-json --merge
openclaw config set agents.defaults.model 'fireworks/accounts/fireworks/routers/glm-5p3-fast'

openclaw mcp add trato --command node \
  --arg "$PWD/mcp/trato-mcp.mjs" --cwd "$PWD" \
  --env TRATO_STATE_DIR="$PWD/.state"
openclaw mcp probe trato                 # 6 tools
openclaw skills install ./skills/trato-delivery --as trato-delivery

# the demo, one turn at a time
openclaw agent --local --session-key trato-demo \
  --message "le hice el logo a Kiosco Luz por 800 USDC, 100% para mí, entrego el 20 de diciembre"
openclaw agent --local --session-key trato-demo --message "dale, creala"
openclaw agent --local --session-key trato-demo --message "¿ya pagó el cliente?"
```

`--local` runs the turn in the CLI process, so you do not need the Gateway running. The same session key keeps the conversation, which is what makes the second turn a confirmation of the draft the first one built.

## Notes for judges and for anyone reusing this

- The owner secret lives only in `.state/owner.env` (gitignored) or the environment. It is a testnet key with no value.
- `create_delivery` requires an explicit `confirm: true`, so no tool call can spend or commit anything by accident.
- The metadata hash is sha256 over a canonical JSON (sorted keys), so the receipt can be rebuilt by anyone from the published metadata.
- Model provider: OpenClaw runs on whatever model the user configured (this repo does not ship or pay for one). No paid service is required by the code: a public RPC endpoint is enough.
- The Trato contract and the console page (https://rfacuuu.github.io/trato/) predate this folder; the OpenClaw integration, the MCP server and the console here are new work.

## El mismo agente, dentro del chat de la app

`web/src/lib/agent/` corre este mismo ciclo en el navegador, para que el chat del Agente de la app
publicada arme la entrega de verdad: el modelo elige una herramienta (`mi_cuenta`, `leer_contrato`,
`armar_borrador`, `recordar_cuenta`, `crear_entrega`, `estado_entrega`), la herramienta habla con el
contrato de Stellar testnet y el resultado vuelve al modelo. La diferencia con el CLI es quién firma:
en la app firma la cuenta de la persona, que vive en su navegador (`lib/agent/account.ts`), porque el
sitio es estático y no hay servidor que guarde una clave. El modelo entra por el proxy del Worker
(`worker/`), así que la key tampoco viaja al navegador.
