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
| `TRATO_CONTRACT_ID` | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` |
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

The console reads the same `.state/state.json`. Drafts the agent built appear under "Esperando tu ok" with a green badge; pressing "Crear entrega" signs the same transaction the agent would.

## Check the tools without a model

```bash
node test/mcp-client.mjs              # parse + build, no chain write
node test/mcp-client.mjs --create     # also creates the delivery on testnet
```

## Notes for judges and for anyone reusing this

- The owner secret lives only in `.state/owner.env` (gitignored) or the environment. It is a testnet key with no value.
- `create_delivery` requires an explicit `confirm: true`, so no tool call can spend or commit anything by accident.
- The metadata hash is sha256 over a canonical JSON (sorted keys), so the receipt can be rebuilt by anyone from the published metadata.
- Model provider: OpenClaw runs on whatever model the user configured (this repo does not ship or pay for one). No paid service is required by the code: a public RPC endpoint is enough.
- The Trato contract and the console page (https://rfacuuu.github.io/trato/) predate this folder; the OpenClaw integration, the MCP server and the console here are new work.
