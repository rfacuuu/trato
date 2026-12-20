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

Each one is a separate signed transaction on mainnet. All of them were made from the browser
frontend for the mission; the hashes below are the receipts.

| # | Function | What it does | Where in the code | Transaction |
| --- | --- | --- | --- | --- |
| 1 | `create_delivery` | Creates delivery #1: 1 TRATO, split 60/40, 32-byte name hash, expiry in 30 days | [`contracts/trato/src/lib.rs:157`](../contracts/trato/src/lib.rs#L157) | [`2e5cce8a…cc807`](https://stellar.expert/explorer/public/tx/2e5cce8af8aebf31e170c7f0f79b0023ec6f5cf96fd4b46f43ef8b85cf8cc807) |
| 2 | `pay` | The client deposits the 1 TRATO into the contract | [`contracts/trato/src/lib.rs:229`](../contracts/trato/src/lib.rs#L229) | [`3c75970f…1d720`](https://stellar.expert/explorer/public/tx/3c75970f063822a89d8e161e1137a9d71c7a4380966b6cabfd0ee37fe7a1d720) |
| 3 | `claim` | The 60% collaborator takes their share | [`contracts/trato/src/lib.rs:257`](../contracts/trato/src/lib.rs#L257) | [`00d92750…36326`](https://stellar.expert/explorer/public/tx/00d9275078f29b47c4e4184c99145f12a6f45beea081a64338624152b7036326) |
| 4 | `close` | Closes delivery #1 once 10,000 bps were claimed | [`contracts/trato/src/lib.rs:339`](../contracts/trato/src/lib.rs#L339) | [`094f7385…3a39a6`](https://stellar.expert/explorer/public/tx/094f7385bff72b1d29053959097666ed7de26869526a26f3ac5d5ec4bf3a39a6) |
| 5 | `refund` | Returns the money to the client on delivery #2, before anyone claimed | [`contracts/trato/src/lib.rs:313`](../contracts/trato/src/lib.rs#L313) | [`e289d7d6…d79076`](https://stellar.expert/explorer/public/tx/e289d7d622971049f16e8a10fc57b993e9fc1ca85c2cee59f75f29001cd79076) |

The remaining calls of the same run, for completeness:

| Function | Why it is here | Where in the code | Transaction |
| --- | --- | --- | --- |
| `claim` (40%) | The second collaborator of delivery #1 takes their share | [`lib.rs:257`](../contracts/trato/src/lib.rs#L257) | [`dc494f66…d1e586`](https://stellar.expert/explorer/public/tx/dc494f663f5a0e24aeb61f709a2d25170bc4d0c0e141747d49e74dab20d1e586) |
| `create_delivery` (delivery #2) | Second delivery, used for the refund | [`lib.rs:157`](../contracts/trato/src/lib.rs#L157) | [`aff194eb…f4208aa`](https://stellar.expert/explorer/public/tx/aff194eb558a79db4edf498bc06189b7ca50e726238485597f63b444df4208aa) |
| `pay` (delivery #2) | Deposits delivery #2 | [`lib.rs:229`](../contracts/trato/src/lib.rs#L229) | [`3e22a5a4…93427d`](https://stellar.expert/explorer/public/tx/3e22a5a4a8176b32f1bcb5a4c395a6bf43832987c60770b28f3cebec8893427d) |
| `get_delivery` | Reads delivery #1 back from the chain | [`lib.rs:393`](../contracts/trato/src/lib.rs#L393) | [`23a5be9d…4b3de3`](https://stellar.expert/explorer/public/tx/23a5be9d30a2d051d7d9f1f78a41cc3c464b67dd5bcb65848df02e0d904b3de3) |

Deployment transactions:

| Step | Transaction |
| --- | --- |
| Upload the wasm | [`accd70a3…b1af4`](https://stellar.expert/explorer/public/tx/accd70a3e94a97963c05b1da8328c57f3d8f1f3fe1a6765406833d5ec41b1af4) |
| Create the contract with the token in the constructor | [`ce695ece…f95207`](https://stellar.expert/explorer/public/tx/ce695ece8a98808c1d69a220b6757bdfda69b509118b3cccb1f0187a74f95207) |
| Create the token's SAC | [`56af4262…ddbe`](https://stellar.expert/explorer/public/tx/56af4262b9b691ef89a79e18fa77f02843751af677cc9a445ebb56e9ae06ddbe) |
| Issue 1,000 TRATO to the test client | [`9169c3fc…d8b35`](https://stellar.expert/explorer/public/tx/9169c3fc7b537844c160cfdac46ec360b4ab98c4b94ad7e3a37c3f9aeb2d8b35) |

## What the contract holds

- Delivery #1 is `Closed`: 10,000 bps claimed, `paid_out` 1.0000000 TRATO, two collaborators paid.
- Delivery #2 is `Refunded`: the client got the money back before anyone claimed.
- The token is `TRATO`, issued for this demo. It is not USDC and it is worth nothing: it exists to
  show the full flow on mainnet without putting real money at risk.

## What this deployment does not fix

These are the known limits of the contract, documented in the README as well:

- The token is set in the constructor and cannot be changed without deploying again.
- The owner can replace the split while nobody has paid (`set_splits`).
- `refund` and `expire` both require the owner's signature, so a client cannot recover the money on
  their own if the owner disappears.
- No audit, no amount limits.
