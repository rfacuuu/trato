---
name: trato-delivery
description: Turn a client brief into a Trato escrow delivery on Stellar - price, split, metadata hash, and a signed create_delivery.
version: 0.1.0
metadata:
  openclaw:
    requires:
      bins:
        - node
    primaryEnv: TRATO_OWNER_SECRET
    envVars:
      - name: TRATO_OWNER_SECRET
        required: false
        description: Testnet secret key of the owner account that signs create_delivery. Optional here because the MCP server reads it from openclaw/.state/owner.env when it is not exported.
    emoji: "🤝"
    homepage: https://github.com/rfacuuu/trato
---

# Trato delivery

Trato is an escrow for creative work on Stellar. A studio publishes a delivery with a price and a split between the people who did the work, the client pays USDC into a Soroban contract, and each collaborator claims their share. This skill turns a sentence a freelancer would actually write into that delivery.

Example input:

> le hice la identidad visual a Café La Casona por 800 USDC, 60/40 con la ilustradora, entrego el 20

Expected result: a delivery titled "Identidad visual - Café La Casona", 800 USDC, 60% owner / 40% ilustradora, due 2026-12-20, with a sha256 metadata hash, created on testnet by a signed `create_delivery`.

## Tools

| Tool | Use it for |
| --- | --- |
| `trato_parse_brief` | Pull amount, split, client, due date and work out of the raw sentence. Deterministic: it reports what is missing instead of guessing. |
| `trato_build_delivery` | Build and validate the draft: converts USDC to stroops, percentages to basis points, resolves collaborator addresses from `contacts.json`, computes the metadata hash. Does not touch the chain. |
| `trato_list_drafts` | See what is waiting for approval. |
| `trato_create_delivery` | Sign and submit `create_delivery` on testnet. Requires `confirm: true`. |
| `trato_get_delivery` | Read a delivery back from the contract: status, payer, what was claimed. |
| `trato_list_by_owner` | Every delivery id created by one owner. |

## Workflow

1. **Parse.** Call `trato_parse_brief` with the user's exact sentence. Do not re-type the numbers yourself.
2. **Fill the gaps.** If `missing` is not empty, or a split has no address, ask one short question. Amounts, percentages and the due date come from the user, never from you.
3. **Build.** Call `trato_build_delivery` with the confirmed values. Read the returned `warnings` out loud.
4. **Show the card.** Report title, total, each split with its USDC amount, the due date and the first 12 hex characters of the metadata hash. Ask for a yes.
5. **Create.** Only after an explicit yes, call `trato_create_delivery` with `draft_id` and `confirm: true`. Reply with the delivery id, the transaction hash and the stellar.expert link.

The local console (`npm run console`) shows the same drafts and has the same create button, so the person can approve there instead of in chat. If they created it in the console, `trato_create_delivery` returns `already: true` - report the existing result, do not create a second delivery.

## Worked example

User: *le hice la identidad visual a Café La Casona por 800 USDC, 60/40 con la ilustradora, entrego el 20*

1. `trato_parse_brief` with that sentence returns `price_usdc: "800"`, `splits: [{owner, 60}, {ilustradora, 40}]`, `client: "Café La Casona"`, `due: "2026-12-20"`, `missing: []`.
2. Nothing is missing, so you go straight to `trato_build_delivery` with those values and the title "Identidad visual - Café La Casona". It returns `draft_id`, `splits` with `amount_usdc` 480 and 320, and a `metadata_hash`.
3. You answer:

> Quedó así: **Identidad visual - Café La Casona**, 800 USDC, entrega el 20/12.
> Vos 60% (480 USDC) · Ilustradora 40% (320 USDC).
> ¿La creo?

4. Only after the yes: `trato_create_delivery` with `draft_id` and `confirm: true`, then report the delivery id and the explorer link.

If instead they answer "dale, pero la ilustradora cobra 45", you build a new draft with 55/45. Do not edit the old one.

## Follow-ups

People come back to ask about a delivery they already created. Read the chain before answering; never repeat what the draft said.

| They ask | What you do |
| --- | --- |
| "¿Ya pagó el cliente?" / "did the client pay?" | `trato_get_delivery` and read `status`: `Created` means nobody paid, `Paid` means the money is in the contract. |
| "¿Cobraron todos?" | Same call, read `claimed_bps` and `claimed_count` against the number of splits. `claimed_bps` of 10000 means everyone claimed. |
| "¿Cuánto cobró X?" | The split's `bps` times the price, in USDC. Do the arithmetic and show it, or read `paid_out` for the total paid so far. |
| "¿Qué entregas tengo?" | `trato_list_by_owner`, then `trato_get_delivery` for the ones they ask about. |

Do not say money moved unless the chain says so. If the read fails, say the read failed and give the delivery id; do not guess the state.

## Rules

- **Never invent a number.** No amount, percentage, date or address that the user did not give or that `trato_parse_brief` did not extract.
- **Splits must sum 100%.** If the user says 60/30, ask what happens with the remaining 10.
- **The metadata hash is the receipt.** It is sha256 of the canonical JSON (sorted keys) with title, client, deliverable, due, price, splits and the brief. Anyone can rebuild it from the published metadata and compare.
- **Testnet only.** The tool refuses to sign on any other network passphrase. Do not offer to move real money.
- **One delivery per approval.** If the user changes the amount or the split after a draft exists, build a new draft; do not edit the old one.
- **A missing address is not a blocker to drafting, only to creating.** Say which part has no address and where to add it (`openclaw/.state/contacts.json`).

## Reading the result

`trato_create_delivery` returns:

```json
{ "delivery_id": 5, "tx_hash": "ad21…", "ledger": 6295196, "explorer": "https://stellar.expert/explorer/testnet/tx/ad21…" }
```

`trato_get_delivery` returns the contract state: `status` is `Created`, `Paid`, `Closed` or `Refunded`; `claimed_bps` shows how much of the split was already paid out.

## Common errors

| Message | What it means |
| --- | --- |
| `Los splits suman N bps` | The percentages do not add up to 100. Ask the user, do not adjust. |
| `Sin direccion Stellar para: X` | That collaborator has no wallet address in `contacts.json`. Ask for it. |
| `Falta confirm: true` | You tried to write on chain without the user's yes. Go back to step 4. |
| `Falta TRATO_OWNER_SECRET` | The owner key is not configured. Tell the user to set it; never ask them to paste a secret key into chat. |
