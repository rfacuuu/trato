# Trato

Escrow for creative work on Stellar.

A studio or a freelancer publishes a delivery with a price and a split between the people who did the work. The client pays in USDC and the money sits in a Soroban contract until the work is delivered: each collaborator claims their share, the owner closes the delivery, and the whole history stays public on chain.

App web y Worker en Stellar testnet: **`CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E`**, activo **TST de prueba**.

La tabla histórica conserva el despliegue original y sus transacciones (USDC de prueba).
Demo page: **https://rfacuuu.github.io/trato/**
Demo video, 90 seconds with voice: **https://rfacuuu.github.io/trato/trato-demo-voz.mp4**

## Who it is for

Small studios and freelancers that invoice in dollars and split the work between two or three people. The client gets a receipt it can verify; the collaborators get paid without trusting the person who collected the money; and the delivery keeps a public record that it was paid for, which is what an invoice should be.

The client does not need a wallet with a balance of its own on chain: it signs one `pay` call, and the contract does the rest.

## How it works

| State | How it gets there | What it means |
| --- | --- | --- |
| `Created` | `create_delivery` | Price, split and metadata hash are set. Nobody paid yet. |
| `Paid` | `pay` | The client's USDC is in the contract. Collaborators can claim. |
| `Closed` | `close` | Every basis point was claimed and paid out. |
| `Refunded` | `refund` | The owner returned the money to the client before anyone claimed. |

The happy path: the owner creates the delivery, the client pays, each collaborator claims their share, the owner closes it. Every step is a signed transaction, so the client, the owner and the collaborators each have proof of what happened without asking anyone.

## Contract API

All functions live in `contracts/trato/src/lib.rs`.

| Function | Who signs | What it does |
| --- | --- | --- |
| `__constructor(token)` | deployer | Stores the SEP-41 token used by every delivery in this deployment. |
| `create_delivery(owner, price, splits, metadata_hash) -> u64` | owner | Creates a delivery and returns its id. `splits` must add up to 10,000 bps. |
| `set_splits(id, splits)` | owner | Replaces the split while nobody has paid. |
| `pay(id, payer)` | payer | Moves `price` from the payer to the contract with SEP-41 `transfer`. |
| `claim(id, collaborator) -> i128` | collaborator | Pays one collaborator their share and returns the amount. |
| `refund(id)` | owner | Returns the money to the payer while nothing was paid out. |
| `close(id)` | owner | Closes the delivery once 10,000 bps were claimed. |
| `get_delivery(id) -> Delivery` | anyone | Full state of one delivery. |
| `list_by(owner) -> Vec<u64>` | anyone | Delivery ids created by an owner, oldest first. |

A `Delivery` holds the owner, price, splits, metadata hash, status, payer, claimed basis points, how many collaborators claimed, how much was paid out, and the three timestamps.

## Contract IDs (Stellar testnet)

| What | Address |
| --- | --- |
| Trato contract | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` |
| USDC used in the demo (Stellar Asset Contract) | `CABWITPA3NBVCW3W4DRM3FS2F5FC44RX6VOHDVSYIOUYD6PSBDHSODPO` |
| Asset behind it | `USDC:GBQA64BSBG6BJPKKZ7LLDS6264ZGNRZQ2R2AFBTILPV5TQ5JQ5S7AOCQ` |

Transactions from the end-to-end run:

| Step | Transaction |
| --- | --- |
| Deploy | [`6f7a359c…99432`](https://stellar.expert/explorer/testnet/tx/6f7a359c1785ec962824054afab75ff29c9f8053fdfc864dc1145763c2d99432) |
| `create_delivery` | [`5ee6fc86…885854`](https://stellar.expert/explorer/testnet/tx/5ee6fc8609401e762ed00fa5934877408985ee3df2b80a72932bafc64b885854) |
| `pay` | [`f9eee30e…63e56a`](https://stellar.expert/explorer/testnet/tx/f9eee30e44db0c6cc096abcee5264d91cf0912b8393907ba3a60126b7c63e56a) |
| `claim` (60%) | [`cc2fad79…67e744c`](https://stellar.expert/explorer/testnet/tx/cc2fad799edc76971039e2a9dd54ebceb6cbdb82429b24cd5eca0586c67e744c) |
| `claim` (40%) | [`49de4239…aadec47`](https://stellar.expert/explorer/testnet/tx/49de42397c7b9f13f456714ed02a07e910f55a42ebefcf761ad450d44aadec47) |
| `close` | [`738b4516…047a4db`](https://stellar.expert/explorer/testnet/tx/738b4516a21e0d3bbf5e2e3be7e9a7043f835b8d3fd7713108e21f263047a4db) |

The token is a test USDC asset issued for this demo. Any SEP-41 token works: the address is a constructor argument.

## Run it locally

Requirements: Rust stable with the `wasm32v1-none` target, and Stellar CLI 30 or newer.

```bash
rustup target add wasm32v1-none
stellar contract build
cargo test
```

Deploy your own copy and run one delivery end to end:

```bash
# a throwaway testnet identity, funded by friendbot
stellar keys generate me --network testnet --fund

CONTRACT=$(stellar contract deploy \
  --wasm target/wasm32v1-none/release/trato.wasm \
  --source me --network testnet \
  -- --token <SEP-41 token address>)

stellar contract invoke --id $CONTRACT --source me --network testnet -- \
  create_delivery \
  --owner $(stellar keys address me) \
  --price 1500000000 \
  --splits '[{"collaborator":"G…","bps":6000},{"collaborator":"G…","bps":4000}]' \
  --metadata_hash 6a1646a8ba008057e107afd84fa2d1d6fb1c97d3dda60ae3cab3dac34cd5af98

stellar contract invoke --id $CONTRACT --source <client> --network testnet -- \
  pay --id 1 --payer $(stellar keys address client)
```

`examples/delivery-metadata.json` is the document whose SHA-256 is the `metadata_hash` used in the demo.

## The demo page

The site at https://rfacuuu.github.io/trato/ has three pages:

| Page | What it is |
| --- | --- |
| `docs/app/` | The app: you describe the deal in your own words and the screen is drawn for you. |
| `docs/contract.html` | The contract view: reads delivery #1 live from Soroban RPC with no backend, connects a wallet (Freighter, xBull or Albedo) to show address and balance, and has the vault screen. |
| `docs/index.html` | A router of a few lines: sends you to `app/`, except when the URL carries the `#baf-boveda` hash used in the challenge submission, which opens `contract.html` with the vault screen. |

To serve the whole thing locally:

```bash
python3 -m http.server --directory docs 8000
```

Then open http://localhost:8000/ for the app, or http://localhost:8000/contract.html for the contract view and the vault.

## La Bóveda

Built for the Ship It Argentina express challenge on December 17: a second contract, `contracts/vault`, that holds 5.555 XLM of testnet XLM and hands all of it to whoever sends the right code. The demo page has the screen: connect a wallet, type the code, sign, and the XLM move to your account.

| What | Value |
| --- | --- |
| Vault contract | `CCU5XT5NMF4DVZNEXTN4SH37EHOMGOFHXOGOGDH4OKCM7W7CWV5EOWHC` |
| Locked | 5.555 XLM (testnet) |
| Code | `Ship It` |
| Explorer | [stellar.expert](https://stellar.expert/explorer/testnet/contract/CCU5XT5NMF4DVZNEXTN4SH37EHOMGOFHXOGOGDH4OKCM7W7CWV5EOWHC) |

```rust
pub fn claim(env: Env, claimant: Address, code: String) -> i128
pub fn rescue(env: Env, admin: Address) -> i128   // el creador recupera lo que nadie reclamó
pub fn top_up(env: Env, from: Address, amount: i128) -> i128   // cualquiera suma XLM mientras siga abierta
pub fn reopen(env: Env, admin: Address, code: String) -> bool  // el creador la rearma con otro código
pub fn amount(env: Env) -> i128
pub fn is_open(env: Env) -> bool
```

`claim` checks the code against the one fixed in the constructor, transfers the whole balance to the caller and closes the vault, so it can only be opened once. The contract has six tests in `contracts/vault/src/test.rs`: the right code pays out, a wrong code is rejected and leaves the vault open, the creator can rescue funds nobody claimed, anyone can add XLM while the vault is open, `top_up` is rejected once the vault has been claimed, and `reopen` arms it again with a new code that replaces the old one.

Testnet runs:

| Step | Transaction |
| --- | --- |
| Deploy | [`d0251e25…f51e7`](https://stellar.expert/explorer/testnet/tx/d0251e25ea94f24c3bb40147ea6c9a0f73d06f98ad852971154a9022a26f51e7) |
| `claim` (code correcto) | [`9e2478ea…628e9`](https://stellar.expert/explorer/testnet/tx/9e2478ea1049f4d7d2adcf24dc8c5f58b3a7e47379242bc817d1b85a22d628e9) |

The vault was built in the browser: the page builds the `claim` call with `@stellar/stellar-sdk`, simulates it against Soroban RPC, asks the connected wallet to sign, and sends it.

### `top_up` y `reopen`

Dos funciones más, cada una desplegada en su propia instancia y con su transacción:

| Instancia | Función | Transacciones |
| --- | --- | --- |
| [`CACBSFER7LII3EF7LALZKCOEIBLJ2MZFN7767LTH7V5NUFEFAPJ6EEK`](https://stellar.expert/explorer/testnet/contract/CACBSFER7LII3EF7LALZKCOEIBLJ2MZFN7767LTH7V5NUFEFAPJ6EEK) | `top_up` | [deploy](https://stellar.expert/explorer/testnet/tx/be0eef6334869987b9f52e4bc0520cd5e58309631da80e6ae68be7bb94a3f06e) · [`top_up`](https://stellar.expert/explorer/testnet/tx/4dff47ed03d91adffe95b2cf4228a21925f2b93e079c42a698655ba2763ccdd5) |
| [`CBPAMB67LSJQDLPPFLIZYUNZ4V4RE4VDEFUE54HAL554JCJK7GJTPRJL`](https://stellar.expert/explorer/testnet/contract/CBPAMB67LSJQDLPPFLIZYUNZ4V4RE4VDEFUE54HAL554JCJK7GJTPRJL) | `reopen` | [deploy](https://stellar.expert/explorer/testnet/tx/236f425f2f9f6a4d2a780ea4aa8d630eaaf8bf2b7f71f7b0942253cd7af9fe53) · [`reopen`](https://stellar.expert/explorer/testnet/tx/eb3bbe4f56e252153f4c682633f7c9272e79a7f1b2300e8462b5c1346190133d) |

`top_up` deja que cualquiera sume XLM mientras la bóveda siga abierta y devuelve el total nuevo: en la primera instancia sumó 500 XLM y la dejó en 5.605 XLM. Rechaza montos en cero o negativos y una bóveda ya reclamada. `reopen` deja que el creador ponga un código nuevo y vuelva a armar la bóveda, así el mismo contrato se puede prestar dos veces. Las dos instancias se desplegaron desde una cuenta de testnet nueva fondeada con Friendbot, que es la que firma las llamadas.

## La app: describís el trato y la pantalla se dibuja

En **https://rfacuuu.github.io/trato/app/** hay una app donde el trato no se carga en un formulario: se cuenta con palabras y el modelo responde con la pantalla. Precio, reparto con la barra de cada uno, términos, y el bloque con la llamada exacta al contrato (`create_delivery` con los stroops y los puntos básicos ya convertidos).

Está construida con **OpenUI**: el modelo no escribe párrafos, escribe OpenUI Lang, y una librería de once componentes propia de Trato (`Sheet`, `Money`, `Split`, `Share`, `Facts`, `Row`, `Steps`, `Call`, `Note`, `Actions`, `Button`) lo dibuja a medida que llega.

- **Las pantallas se generan en vivo.** Escribís el trato, la app le pide la pantalla a OpenUI Gateway y el renderer la arma mientras el modelo la escribe: no hay pantalla guardada de por medio. Los tres ejemplos de la portada son preguntas, no archivos.
- **Los datos de la entrega no los inventa el modelo.** La app lee `get_delivery(1)` del contrato desde el navegador por Soroban RPC (simulación, no firma nada) y le pasa ese JSON al modelo, que solo puede usar esos valores.
- **La key no está en la página.** El sitio es estático y GitHub Pages no corre backend, así que entre la app y Gateway hay un Worker de Cloudflare, `worker/`, desplegado en **https://trato-gateway.facundoromero.workers.dev**: guarda la key como secret, solo acepta pedidos desde `rfacuuu.github.io`, limita tamaño, modelo y frecuencia, y deja pasar el streaming. El navegador nunca ve la key. Ver `worker/README.md`.
- **Sin proxy también anda:** si la página se compila sin `NEXT_PUBLIC_GATEWAY_PROXY`, el botón *modelo* acepta una key propia que queda solo en ese navegador, y como último recurso la app cae en las pantallas ya escritas que viven en `web/src/lib/screens.json`, para que la demo nunca quede en blanco.

### Correr la app

```bash
cd web
npm install
NEXT_PUBLIC_BASE_PATH= npm run dev        # http://localhost:3000
NEXT_PUBLIC_BASE_PATH=/trato/app npm run build
cp -r out/. ../docs/app/                  # publicar en GitHub Pages
```

`/preview` muestra la librería de componentes renderizada desde OpenUI Lang escrito a mano, sin modelo en el medio.

### Estado del flujo

Leer la cadena y dibujar la pantalla anda hoy. Firmar (crear la entrega, pagar, reclamar) todavía no: eso necesita la wallet en el navegador, que es el paso siguiente del producto. La pantalla ya prepara y copia la llamada exacta que hay que firmar.

## Design decisions

- **The token is fixed per deployment.** `create_delivery` takes no token argument, so the token is set once in the constructor and every delivery in a deployment settles in the same asset. It keeps the call small and the contract's accounting simple.
- **Splits are basis points that must add up to 10,000.** Integer bps avoid floating point money, and the sum check makes a delivery that cannot be fully paid out impossible to create.
- **Claims are pull-based.** The contract never loops over collaborators to push money: each collaborator claims their own share, so a delivery with a collaborator who never shows up still closes for everyone else.
- **The last claimer takes the rounding dust.** Integer division can leave a stroop or two behind; the final claim transfers the remaining balance, so a closed delivery leaves nothing in the contract.
- **`refund` only works before the first claim.** Once one collaborator has been paid, the owner cannot pull the money back; a partial refund would need a new function and a different accounting model.
- **The brief is a 32-byte hash.** The contract stores a hash instead of a document, so the terms can live anywhere (a PDF, a commit, a Notion page) and anyone can check the hash matches.

## Status

Build 1 for the Stellar hackathons: contract, tests, testnet deploy, demo page. See [STATUS.md](STATUS.md) for what is left and the submission steps. Not audited, testnet only, no real funds.

## License

MIT

## Shipping on December 20

On Sunday, December 20 we ship the version anyone can use: the demo stops being read-only and gets a wallet, so a client can create a delivery, pay in USDC and each collaborator can claim their share on testnet. It all runs against the contract above; the repo, the public demo and this README are the submission.

## What it looks like

![Delivery #1 read live from the Trato contract on Stellar testnet](docs/screenshot.png)

That is the public demo at https://rfacuuu.github.io/trato/ reading delivery #1 from testnet.

## How it connects to Stellar

```mermaid
flowchart TD
A[owner: create_delivery] --> B[client: pay in USDC]
B --> C[Trato contract holds the USDC]
C --> D[collaborator: claim share]
D --> E[owner: close]
```

Every step is a signed transaction against the Trato contract on Stellar testnet; the demo reads `get_delivery(1)` through Soroban RPC with no backend, and only asks for a wallet when you connect one or open the vault.
