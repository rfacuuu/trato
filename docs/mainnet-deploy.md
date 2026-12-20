# Trato on mainnet

Deployed for the Ship It Argentina mainnet mission. The public app and the jury demo stay on
testnet; this document covers the mainnet deployment and the five calls that were made against it.

- **Contract:** [`CDRLNAL3LHJJ5T7ZGIVZBODQ5GCDDCZP6RGHEZAGKAFNKLE5INLGX6B5`](https://stellar.expert/explorer/public/contract/CDRLNAL3LHJJ5T7ZGIVZBODQ5GCDDCZP6RGHEZAGKAFNKLE5INLGX6B5)
- **Token:** `TRATO` issued by `GDZNWVMKPGWRSVYEF4K4PI3CFHXJAMSB6U4I5GFLVOSW4ALWO3YKVGN2`
- **Token contract (SAC):** [`CBHWWV5IZEKC6XPPRXQRGJZW6B3FCM423DHYUWEI3VD35GZX27VQVRQN`](https://stellar.expert/explorer/public/contract/CBHWWV5IZEKC6XPPRXQRGJZW6B3FCM423DHYUWEI3VD35GZX27VQVRQN)
- **Network:** Stellar mainnet (`Public Global Stellar Network ; September 2015`)

The contract is the same Rust source as the testnet deployment, built from
`contracts/trato/src/lib.rs` with `soroban-sdk` 30. The wasm is 13,441 bytes, sha256
`4651fa54cd3a562e63b5ceac21842c50006189add61b99b9ce1fc7dd7b25c054`.

## The five calls

The page [`docs/mainnet.html`](mainnet.html) (live at
<https://rfacuuu.github.io/trato/mainnet.html>) is a standalone frontend for this deployment. It
connects a wallet (Freighter or Albedo; signing always happens in the wallet, the page never asks for a secret key) and calls the five
functions straight from the browser with `stellar-sdk` against `mainnet.sorobanrpc.com`. The
buttons below are the ones that were pressed for this run, and the hashes are the receipts.

| # | Function | Frontend component | Contract | What it did | Transaction |
| --- | --- | --- | --- | --- | --- |
| 1 | `create_delivery` | `crear()` at [`docs/mainnet.html:211`](https://github.com/rfacuuu/trato/blob/main/docs/mainnet.html#L211), button `#fn-create` (wired at [`:280`](https://github.com/rfacuuu/trato/blob/main/docs/mainnet.html#L280)) | [`lib.rs:157`](../contracts/trato/src/lib.rs#L157) | Delivery #4: 1 TRATO, 10,000 bps to the connected account, expiry in 30 days | [`3bcf4852...08418`](https://stellar.expert/explorer/public/tx/3bcf48526258c01e7bf56461b71e1b991dd4f1ddce1d5de04f1ff4a1da908418) |
| 2 | `pay` | `pagar()` at [`docs/mainnet.html:222`](https://github.com/rfacuuu/trato/blob/main/docs/mainnet.html#L222), button `#fn-pay` (wired at [`:281`](https://github.com/rfacuuu/trato/blob/main/docs/mainnet.html#L281)) | [`lib.rs:229`](../contracts/trato/src/lib.rs#L229) | The client deposits the 1 TRATO into the contract | [`330a9680...d0c947`](https://stellar.expert/explorer/public/tx/330a968062cfa9d5ec47dde4538d326eb071bb8b8eb19940221d918d84d0c947) |
| 3 | `claim` | `cobrar()` at [`docs/mainnet.html:229`](https://github.com/rfacuuu/trato/blob/main/docs/mainnet.html#L229), button `#fn-claim` (wired at [`:282`](https://github.com/rfacuuu/trato/blob/main/docs/mainnet.html#L282)) | [`lib.rs:257`](../contracts/trato/src/lib.rs#L257) | The collaborator takes their 10,000 bps | [`30952440...1e8756`](https://stellar.expert/explorer/public/tx/3095244054f716a203e47a17972825f1c65d72fcd559a2f841f4f453331e8756) |
| 4 | `close` | `cerrar()` at [`docs/mainnet.html:236`](https://github.com/rfacuuu/trato/blob/main/docs/mainnet.html#L236), button `#fn-close` (wired at [`:283`](https://github.com/rfacuuu/trato/blob/main/docs/mainnet.html#L283)) | [`lib.rs:339`](../contracts/trato/src/lib.rs#L339) | Closes delivery #4 now that 10,000 bps were claimed | [`9af99526...62a8d3`](https://stellar.expert/explorer/public/tx/9af99526c99f8bff52bdf7a0a8f54a265e8003e7cb32b4dd0c5e2970a762a8d3) |
| 5 | `refund` | `devolver()` at [`docs/mainnet.html:243`](https://github.com/rfacuuu/trato/blob/main/docs/mainnet.html#L243), button `#fn-refund` (wired at [`:284`](https://github.com/rfacuuu/trato/blob/main/docs/mainnet.html#L284)) | [`lib.rs:313`](../contracts/trato/src/lib.rs#L313) | Returns delivery #5 to the client before anyone claimed | [`22dc65fc...2f9c0a`](https://stellar.expert/explorer/public/tx/22dc65fc71fee5ff145fba89c3e6717b644a9c0bfcb8639b48046d721e2f9c0a) |

Delivery #5, used for the refund, needed its own `create_delivery` and `pay` from the same page:
[`a38735be...2d190d`](https://stellar.expert/explorer/public/tx/a38735be1f5bb2e3fe923521a9246ffeafc84ff0ee4c0bb4ad6f212aa82d190d) and
[`57ea4289...14de83c`](https://stellar.expert/explorer/public/tx/57ea428939d96ce996adfe0f4aa7f5982f69c55105dfe7c2ba5333b6014de83c).
The page also reads the chain with `list_by` and `get_delivery` and shows the deliveries with
their status, price and claimed bps.

The first pass of the same five calls, run from a Node script before the page existed, left
delivery #1 `Closed` (two collaborators) and delivery #2 `Refunded`:

| Function | Transaction |
| --- | --- |
| `create_delivery` (#1) | [`2e5cce8a...cc807`](https://stellar.expert/explorer/public/tx/2e5cce8af8aebf31e170c7f0f79b0023ec6f5cf96fd4b46f43ef8b85cf8cc807) |
| `pay` (#1) | [`3c75970f...1d720`](https://stellar.expert/explorer/public/tx/3c75970f063822a89d8e161e1137a9d71c7a4380966b6cabfd0ee37fe7a1d720) |
| `claim` 60% (#1) | [`00d92750...36326`](https://stellar.expert/explorer/public/tx/00d9275078f29b47c4e4184c99145f12a6f45beea081a64338624152b7036326) |
| `claim` 40% (#1) | [`dc494f66...d1e586`](https://stellar.expert/explorer/public/tx/dc494f663f5a0e24aeb61f709a2d25170bc4d0c0e141747d49e74dab20d1e586) |
| `close` (#1) | [`094f7385...3a39a6`](https://stellar.expert/explorer/public/tx/094f7385bff72b1d29053959097666ed7de26869526a26f3ac5d5ec4bf3a39a6) |
| `create_delivery` (#2) | [`aff194eb...f4208aa`](https://stellar.expert/explorer/public/tx/aff194eb558a79db4edf498bc06189b7ca50e726238485597f63b444df4208aa) |
| `pay` (#2) | [`3e22a5a4...93427d`](https://stellar.expert/explorer/public/tx/3e22a5a4a8176b32f1bcb5a4c395a6bf43832987c60770b28f3cebec8893427d) |
| `refund` (#2) | [`e289d7d6...d79076`](https://stellar.expert/explorer/public/tx/e289d7d622971049f16e8a10fc57b993e9fc1ca85c2cee59f75f29001cd79076) |

Deployment transactions:

| Step | Transaction |
| --- | --- |
| Upload the wasm | [`accd70a3...b1af4`](https://stellar.expert/explorer/public/tx/accd70a3e94a97963c05b1da8328c57f3d8f1f3fe1a6765406833d5ec41b1af4) |
| Create the contract with the token in the constructor | [`ce695ece...f95207`](https://stellar.expert/explorer/public/tx/ce695ece8a98808c1d69a220b6757bdfda69b509118b3cccb1f0187a74f95207) |
| Create the token's SAC | [`56af4262...ddbe`](https://stellar.expert/explorer/public/tx/56af4262b9b691ef89a79e18fa77f02843751af677cc9a445ebb56e9ae06ddbe) |
| Issue 1,000 TRATO to the test client | [`9169c3fc...d8b35`](https://stellar.expert/explorer/public/tx/9169c3fc7b537844c160cfdac46ec360b4ab98c4b94ad7e3a37c3f9aeb2d8b35) |

## What the contract holds

- Delivery #1 is `Closed`: 10,000 bps claimed, `paid_out` 1.0000000 TRATO, two collaborators paid.
- Delivery #2 is `Refunded`: the client got the money back before anyone claimed.
- Delivery #3 is `Paid` with 10,000 bps claimed (the claim landed mid-run, while the page was being tested).
- Delivery #4 is `Closed`: created, paid, claimed and closed from the page in one pass.
- Delivery #5 is `Refunded`: created and paid from the page, then refunded from the page.
- The token is `TRATO`, issued for this demo. It is not USDC and it is worth nothing: it exists to
  show the full flow on mainnet without putting real money at risk.

## What this deployment does not fix

These are the known limits of the contract, documented in the README as well:

- The token is set in the constructor and cannot be changed without deploying again.
- The owner can replace the split while nobody has paid (`set_splits`).
- `refund` and `expire` both require the owner's signature, so a client cannot recover the money on
  their own if the owner disappears.
- No audit, no amount limits.
