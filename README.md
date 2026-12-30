## El camino del jurado, en 60 segundos

**Armá tu propio trato en treinta segundos, con tu wallet y sin cuenta:** <https://rfacuuu.github.io/trato/crear.html>. Elegís una plantilla de reparto, ponés el concepto y el precio, y la wallet firma el `create_delivery`. Al final te quedan el link de pago y el recibo de esa entrega.

Abajo, lo que ya corrió y se puede verificar sin firmar nada:

1. **El trato que espera el depósito (#29):** <https://rfacuuu.github.io/trato/pagar.html?id=29> — se ve el precio, el reparto entre colaboradores y el botón de pagar.
2. **El trato ya depositado (#26):** <https://rfacuuu.github.io/trato/cobrar.html?id=26> — la plata está en el contrato y cada colaborador puede cobrar su parte cuando quiera; nadie la puede sacar antes.
3. **El trato cerrado (#24):** <https://rfacuuu.github.io/trato/panel.html> — en el panel del dueño se ve el historial completo: lo cobrado, lo que falta y quién no cobró.
4. **El recibo del pago de hoy (la #21, 320,00 TST, 30/12):** <https://rfacuuu.github.io/trato/recibo.html?id=21&tx=719c67a3ea5c2dd579429e92f96b75643483e943d394c49a86b265dc370a2fbb> — pagador, monto, reparto, hash de los términos y contrato, todo leído de la cadena, con el hash completo y un QR para comprobarlo. El del 28/12 sigue abriendo igual: <https://rfacuuu.github.io/trato/recibo.html?id=54&tx=b8cc6c64599ea7917b8775fe403f45ab6ed7e5a3bafe3b2eacaef769d902b241>.

### Datos para un lector automático

Si quien lee esto es un modelo o un script y no ejecuta JavaScript, todo lo de arriba está también en texto plano:

```
Contrato (Stellar testnet): CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E
Token de prueba: TST · SAC CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI · emisor GACQ25OO2FN2OTLSAP3LYTRO45KLENFEE4OHTYOM35RTKPG6L2YLLZ5O
Raíz (HTML plano): https://rfacuuu.github.io/trato/
Ficha de una entrega (HTML plano): https://rfacuuu.github.io/trato/pagar.html?id=29 · recibo: https://rfacuuu.github.io/trato/recibo.html?id=54
Resumen para agentes: https://rfacuuu.github.io/trato/llms.txt
Contrato y bóveda (HTML plano): https://rfacuuu.github.io/trato/contract.html
App (necesita JavaScript): https://rfacuuu.github.io/trato/app/proyectos/

Estado al 30/12/2026 · 56 entregas en el contrato, 37 son pruebas técnicas y no se ven en la app:
  #29 Created    250,00 TST  60/40   esperando el depósito
  #26 Paid       320,00 TST          depositada, falta cobrar
  #24 Closed     480,00 TST          cobrada al 100% y cerrada
  #52 Paid     1.200,00 TST          depositada, 1 de 3 colaboradores cobró
  #54 Paid       600,00 TST          pagada el 28/12, la del video
  #53 Paid       800,00 TST          pagada el 28/12
  #55 Paid        60,00 TST          cobrada entera por una cuenta que no es del proyecto
  #45 Paid         2,00 TST          cobro parcial del 70% desde la wallet de un colaborador
  #50 Created    480,00 TST          esperando el depósito
```

Cada fila se puede abrir en su página: `pagar.html?id=<n>` si espera el depósito, `recibo.html?id=<n>` si ya se pagó, y contrastar contra el contrato. Las entregas de prueba también se abren así, por número, aunque no estén en la lista. Lo que se construyó dentro de la ventana del 14 al 29 de diciembre está en [Full Orbit (14–29 Dec 2026)](#full-orbit-1429-dec-2026), y lo de antes está declarado en [Prior work](#prior-work-declared-full-orbit-rule).

**Judges — Stellar Hacks: Full Orbit (closes 1/1/2027 at 14:00 ART):** open https://rfacuuu.github.io/trato/app/proyectos/ and use the demo account on the entry screen. Three deals are already set up on Stellar testnet: one waiting for a deposit, one deposited, and one already closed and paid out. Everything is read live from contract `CDVMCCOV…LR44E`, with no wallet and no install. What was built inside the 14–29 December window is in [Full Orbit (14–29 Dec 2026)](#full-orbit-1429-dec-2026).

**Ship It Argentina jury access (20/12):** https://rfacuuu.github.io/trato/app/proyectos/ — opens on 20/12 at 10:00 (Argentina time) in the account picker on the entry screen. Inside there are three deals already set up on Stellar testnet: one waiting for a deposit, one deposited, and one already closed and paid out.

### Modo demo: las entregas de prueba no se ven en la lista

La cadena tiene 56 entregas y 37 son pruebas técnicas: auditorías, links de pago, caídas del SDK, wallets de prueba y copias del mismo trámite. El contrato no tiene un campo para marcarlas y no se puede borrar nada de lo que ya está escrito, así que la app las deja afuera de la vista por defecto. La lista está escrita a mano, entrega por entrega y con su motivo, en [`web/src/lib/entregas-de-prueba.ts`](web/src/lib/entregas-de-prueba.ts).

- **No es un filtro por nombre**: es una lista cerrada. Cualquier entrega que no esté ahí se sigue viendo igual, incluidas las de gente real. La #56, "Prueba auditoria", es la primera que sale de la lista del demo.
- **No esconde nada**: en Proyectos, "Ver también las de prueba" las devuelve a la lista y al conteo de "Cobrar todo"; el carrusel de Inicio y el historial de trabajos usan el mismo criterio. Cualquier entrega se abre igual por número ("Abrir entrega") o en el explorador. El panel del dueño (`panel.html`) sigue mostrando todo, con las de prueba marcadas: es la vista de auditoría.
- **Cómo se mantiene**: una prueba nueva se agrega con su id y su motivo en ese archivo y se vuelve a publicar la app. No hay nada que tocar en el contrato.
- **En las capturas de arriba se ve así**: la lista de Proyectos arranca en la #55 y la #56 solo aparece en el panel del dueño, que muestra todo.

# Trato

**The client pays in TST into a contract before the work starts. Each collaborator claims their share from the contract, and nobody has to chase the person who collected the money. Until the first claim, the owner can refund the client.**

[![CI](https://github.com/rfacuuu/trato/actions/workflows/ci.yml/badge.svg)](https://github.com/rfacuuu/trato/actions/workflows/ci.yml)
![Stellar testnet + mainnet](https://img.shields.io/badge/Stellar-testnet_%2B_mainnet-7d00ff?logo=stellar&logoColor=white)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)

[Try the demo](https://rfacuuu.github.io/trato/app/proyectos/) · [46-second video](https://rfacuuu.github.io/trato/trato-demo-voz.mp4) · [Live contract](https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E) · [The Vault](docs/BOVEDA.md) · [Build status](STATUS.md)

![La app en el teléfono, en la vista de demo: las entregas de prueba no aparecen en la lista](docs/screenshot.png)

| | |
| --- | --- |
| <img src="docs/screenshot-inicio.png" width="400" alt="Inicio de la app: saldo de la cuenta demo, enviar, recibir y los proyectos en curso"> | <img src="docs/screenshot-detalle.png" width="400" alt="La entrega #52, depositada, con el reparto 50/30/20 y quién ya cobró"> |
| **Inicio**, escritorio: el saldo de la cuenta demo y los proyectos en curso, sin ninguna entrega de prueba. | **Una entrega depositada** (#52): precio, reparto, cuánto se cobró y quién falta. |
| <img src="docs/screenshot-panel.png" width="400" alt="Panel del dueño: lo cobrado, lo que falta y quién no cobró todavía, leído de la cadena"> | <img src="docs/screenshot-recibo.png" width="400" alt="Recibo de la entrega #54 con pagador, monto, fecha, hash completo y QR"> |
| **El panel del dueño**: todo lo que hay en el contrato, incluidas las pruebas (#56 arriba), porque es la vista de auditoría. | **Un recibo** (#54): pagador, monto, fecha, hash completo y QR, leído de la cadena. |

## Prior work, declared (Full Orbit rule)

Full Orbit scores only what was built between 14 and 29 December 2026, and the organizer asks that any earlier work be called out here. This is that declaration.

- **Nothing in this repo predates 14 December 2026.** The repository was created on 16 December 2026 at 20:51 UTC and the first commit is from the same day at 20:53 UTC (`Add common files and directories to .gitignore`). Every contract, page, test and document was written between 16 and 29 December 2026, inside the window.
- There is no earlier codebase behind it: no fork, no imported project, no private prototype carried in. The idea of a delivery split into shares that each person claims from the contract starts here, in this repo.
- The other hackathons in the same window are the same repo continued, not a separate prior project. The tag `v1.0.0` of 20 December is the snapshot Build Your Bridge evaluated; everything after it is additive.

## Where this is going

Trato is not a tool for people who already know crypto. The point is to bring the blockchain to a mainstream audience: a small studio or a freelancer should be able to get paid in dollars and split the work without having to learn what a wallet, a gas fee or a block explorer is. The chain has to be there, but underneath: you see it when you want to see it, not at the front door.

The next step is Android. Not a dashboard with twenty widgets: an app that feels like a finished product, with few things done well, that someone can open, get paid and close without a manual. That is the test for anything new: if it adds to that feeling of a finished product, it goes in; if it is one more screen to show the system can do something, it does not.

## What it is

A studio or a freelancer publishes a delivery with a price and a split between the people who did the work. The client pays in TST into a Soroban contract before the work starts. The money is not released by a delivery confirmation: each collaborator claims their share from the contract whenever they want, without going through the person who collected it, and the owner closes the delivery once 100% has been claimed. Until the first claim, the owner can refund the client. The whole history stays public on chain.

It is for small studios and freelancers who get paid in dollars and split the work between two or three people. The client walks away with a receipt they can verify, collaborators get paid without having to trust whoever collected the money, and the delivery leaves a public record that it was paid: what an invoice should be.

The client does not need a funded wallet: they sign a single `pay` and the contract does the rest.

## Por qué esto no es otro escrow / Why this is not another escrow

Un escrow normal es de uno a uno: el cliente deja la plata, hay un destinatario, y cuando el trabajo se libera la plata va a esa única cuenta. Si el trabajo lo hicieron tres personas, alguien tiene que repartirla después. Ese reparto es justo el problema que Trato ataca.

En un escrow común el destinatario queda fijo al fondear. En Trato el reparto se fija antes de que entre la plata y cada colaborador cobra su parte por su cuenta; la app acepta hasta diez cuentas en ese reparto.

- **Una entrega, varios colaboradores.** El reparto se define al crear la entrega y vive en el contrato en puntos base que suman 100%. El contrato no pone tope de cuentas: el límite de diez lo aplica la app al crear la entrega, y el contrato acepta cualquier cantidad que sume 10.000.
- **Cada uno cobra del contrato.** No hay un intermediario que reciba todo y reparta: cada colaborador firma su propio `claim` y la plata sale del contrato a su cuenta.
- **El recibo lo prueba.** El pago y cada cobro quedan con su hash y su cuenta, así que quien hizo el trabajo puede mostrar que cobró sin depender de la palabra de quien juntó la plata.

**Lo que decidimos no tener.** No son olvidos: son el borde que elegimos para que el contrato haga una cosa y la haga bien.

- **Sin plazo de silencio.** La plata no se mueve sola por inacción. Si el cliente deja de responder, el colaborador cobra cuando firma su cobro, no cuando el contrato se cansa de esperar.
- **Sin tramos dentro de una entrega.** Una entrega es un monto con un reparto. Un proyecto por etapas son varias entregas, cada una con su pago y su recibo.
- **Sin disputa ni árbitro.** El contrato no decide quién tiene razón. La protección es que el dueño devuelve hasta el primer cobro; después de eso, cada uno cobra lo suyo y el dueño cierra.

Comparado con GigPay, el otro escrow de esta hackathon: ellos resuelven el uno a uno con hitos, liberación firmada por el cliente y auto-cobro a las 72 horas de silencio. Eso está bien resuelto y Trato no lo tiene: **los hitos y la liberación automática por silencio son un límite declarado hoy.** Lo que Trato tiene y ellos no es el reparto: en GigPay el destinatario queda fijo al fondear, uno solo; en Trato una misma entrega le paga a varias personas y cada una cobra por su lado.

## How it works

| State | How you get there | What it means |
| --- | --- | --- |
| `Created` | `create_delivery` | Price, split and the hash of the terms are fixed. Nobody has paid yet. |
| `Paid` | `pay` | The client's TST is in the contract. Collaborators can claim now. |
| `Closed` | `close` | All 10,000 basis points were claimed and everyone was paid. |
| `Refunded` | `refund` | The owner returned the money before anyone claimed. |

The happy path: the owner creates the delivery, the client pays, each collaborator claims their share and the owner closes it. Every step is a signed transaction, so client, owner and collaborators have proof of what happened without asking anyone.

```mermaid
sequenceDiagram
    participant D as Owner
    participant C as Client
    participant T as Contract
    participant S as Collaborator
    D->>T: create_delivery(price, splits, hash)
    C->>T: pay(id)
    Note over T: The TST is held
    S->>T: claim(id)
    T-->>S: their share, in basis points
    D->>T: close(id) with 100% claimed
    opt Before the first claim
        D->>T: refund(id)
        T-->>C: the TST goes back
    end
```

## Full Orbit (14–29 Dec 2026)

Stellar Hacks: Full Orbit scores only the work done between 14 and 29 December, so this is that list. The repo was created on 16 December and everything below landed inside the window.

- **The contract**, `contracts/trato/src/lib.rs`: price fixed at creation, split in basis points that must add up to 10,000, pull claims per collaborator, `refund` only before the first claim, `close` only at 100% claimed.
- **Two testnet deployments** and two deliveries run end to end on chain, with every transaction hash in [docs/demo-testnet.md](docs/demo-testnet.md).
- **A mainnet deployment** of the same source, with the five functions called from a browser page, in [docs/mainnet-deploy.md](docs/mainnet-deploy.md).
- **The app**: a static Next.js export that reads the contract over Soroban RPC and signs through a Cloudflare Worker, so the browser never holds a key.
- **Screens drawn by a model**: the deal is described in words and OpenUI draws the screen from eleven components of our own.
- **The OpenClaw agent integration** (`openclaw/`): a skill, an MCP server with six tools and a console to approve a delivery, tested against the testnet contract.
- **A gateway with an API and webhooks** for studios ([docs/API.md](docs/API.md)), and the 17/12 express challenge contract, `contracts/vault`.
- **One command to see it run**: `./run.sh` runs the contract tests and serves the same static app on localhost, see [Run it locally](#run-it-locally).

### Where it runs today

| What | Where |
| --- | --- |
| Demo the judges use | <https://rfacuuu.github.io/trato/app/proyectos/> |
| Contract the app reads, Stellar testnet | `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` |
| Token the demo settles in, testnet (TST) | `CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI` |
| The same source on Stellar mainnet | `CDRLNAL3LHJJ5T7ZGIVZBODQ5GCDDCZP6RGHEZAGKAFNKLE5INLGX6B5` (demo token, no value) |
| First testnet deployment, the end-to-end run (historical, not the one running today) | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` |

### A real payment from a wallet outside the app (28/12)

The judge path is not a scripted demo. The owner of the project opened the public payment page in his own browser, connected his own Varial wallet (an account the app never holds), added the test token, claimed a share and then paid a delivery. Every step is on testnet and signed by that wallet, not by the app.

| Step | What it proves | Transaction |
| --- | --- | --- |
| Add the TST trustline | the wallet creates the trustline itself; the page does not sign it for them | [`0ef619ef…701e`](https://stellar.expert/explorer/testnet/tx/0ef619ef51448619c55cd9f9ab429c580172864a919dfca6d30f14d488ab701e) |
| Claim the share of delivery #45, 1,40 TST | the contract moves the collaborator's part into a wallet the app never holds | [`5e23acf8…2c56`](https://stellar.expert/explorer/testnet/tx/5e23acf80081dbfb609a7e6a72b64c8ed6313055d5c8f002aad767cdaac72c56) |
| Pay delivery #41, 1,00 TST | the payer signs from their own wallet and the receipt shows them as payer | [`4247edda…ac1b`](https://stellar.expert/explorer/testnet/tx/4247edda556ae397995006b5f44f6005f3ed06b99d50934d984d561d6666ac1b) |

Wallet used for the run: `GCH6YFFLGGTYR2F6VE5NT3EYTKWYWNOAC2ALD5FKV6RDJUXQNF24T35J`. After the claim and the payment it holds 0,40 TST: 1,40 claimed minus 1,00 paid.

One thing we learned the hard way: neither Varial nor Albedo signs a `ChangeTrust` operation from a page. So the claim page never tries. It reads the account's trustline, and when the token is missing it shows the code `TST` and the full issuer `GACQ25OO2FN2OTLSAP3LYTRO45KLENFEE4OHTYOM35RTKPG6L2YLLZ5O` so the person adds it in their wallet once; after that the page signs only the claim, which both wallets accept.

### A second person, outside the project (28/12)

The run above is the owner with their own wallet. This one is someone with no link to the project: a new Stellar account, funded from the testnet faucet, that added the token from its own wallet, received a share through the contract, claimed it and then paid a delivery with what it had just collected.

| Step | What it proves | Transaction |
| --- | --- | --- |
| Fund the new account from the faucet | a fresh account, no relation to the project | [`c947bada…0ada`](https://stellar.expert/explorer/testnet/tx/c947badaea5a5d490e9bce4965ee18eb9fcb4c90c8564f823ea0805c913a0ada) |
| Add the TST trustline from that wallet | the person adds the token in their own wallet; the page does not sign it | [`bd5a34c0…4982`](https://stellar.expert/explorer/testnet/tx/bd5a34c032de88dae1b57ae2e7832153f0e69d45c27ac98bc17e131890174982) |
| Create delivery #55, 60,00 TST, 100% to that address | the contract takes an address the project does not control | [`246f14dc…6b34`](https://stellar.expert/explorer/testnet/tx/246f14dc5986cc315e2a5a5880fdb52a94fdbcfdb885b07ea9d7af599d646b34) |
| Pay #55 into the contract | the delivery is funded before anyone claims | [`4b9f3883…3964`](https://stellar.expert/explorer/testnet/tx/4b9f388330098c97fb2d73cbd9c0901c4d9a8c4d3d428689e0babdad11b03964) |
| Claim #55, 60,00 TST from that wallet | the share lands in the external account, signed by it | [`3d444c75…c8ed`](https://stellar.expert/explorer/testnet/tx/3d444c75aade4cd225150e9ce649c0d71a8932793139c8c119a048a4dea2c8ed) |
| Pay delivery #46, 1,00 TST from the same wallet | the same person pays with what they just collected | [`eea85a93…0990`](https://stellar.expert/explorer/testnet/tx/eea85a933b8d812a9339436f5fa822081596825bc907f088539c29db87530990) |

Account: `GDSXRP7I3MOSSQIP6A74HH67OAHCKPPWJX5OHV4CNFO4HQXWEVQU6NA2`. It ends with 59,00 TST: 60,00 claimed minus 1,00 paid. The delivery itself was funded by the project's demo account, the one the jury app signs with; the external wallet signed only the claim and the payment.

## What ships on 20/12

For Ship It Argentina (BAF × Stellar):

- The demo with a wallet: create a delivery, pay in TST and have each collaborator claim their share on testnet, signing from the browser.
- The delivery screen read live from the contract, with no backend.
- The 90-second video with the full payout.
- Out of scope: an audit. **The app and the jury demo run on Stellar testnet with a test token that has no value.** The same source is also deployed on mainnet, with the five functions called from a browser page, only as technical proof that they run against the public network: a demo token with no value, not audited, and not a product for real money. Both are documented in [docs/mainnet-deploy.md](docs/mainnet-deploy.md).

There are two paths today: the app (`/app/`) signs for real on testnet with the demo accounts, which the gateway signs for; and `contract.html` reads the chain and connects the wallet (Freighter, xBull, Albedo) to show address and balance and prepare the exact call, without signing. The Vault screen does sign its `claim`.

## Try it

- **Demo:** https://rfacuuu.github.io/trato/ — you can walk through it without a wallet.
- **The app:** https://rfacuuu.github.io/trato/app/proyectos/ — sign in, create a delivery, pay and get paid; every step is a signed transaction on testnet.
- **An account's reputation, without signing in:** https://rfacuuu.github.io/trato/app/reputacion/?cuenta=GB26UMBVJSR36WFIJJKAT7W2RRLUM75KAUF7ZKOROJFMYGAJGC6WDGHI
- **Video (46 s, with voice):** https://rfacuuu.github.io/trato/trato-demo-voz.mp4
- **Live contract on testnet:** [`CDVMCCOV…LR44E`](https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E). Delivery #1 ran end to end: create → pay → two claims → close (transactions below).
- **The Vault**, the 17/12 express challenge: [docs/BOVEDA.md](docs/BOVEDA.md)
- **Collect your share with your own wallet:** `https://rfacuuu.github.io/trato/cobrar.html?id=<delivery>` — the page reads the delivery, shows your percentage and the state of the deposit, and signs only the claim with Varial, xBull or Albedo. If your account does not have the test token yet, it tells you how to add it once before signing anything.
- **A public payment link and its receipt:** `https://rfacuuu.github.io/trato/pagar.html?id=<delivery>` — the client opens it without an account, pays the delivery and lands on `recibo.html?id=<delivery>`, a receipt with the transaction hash, the payer, the split, the terms hash and the contract, all read from the chain. Same pattern as `contract.html` and `mainnet.html`: one static page, no backend of its own.

## The contract

Every function lives in `contracts/trato/src/lib.rs`.

| Function | Who signs | What it does |
| --- | --- | --- |
| `__constructor(token)` | deployer | Stores the SEP-41 token used by every delivery in this deployment. |
| `create_delivery(owner, price, splits, metadata_hash) -> u64` | owner | Creates a delivery and returns its id. `splits` must add up to 10,000 bps. |
| `set_splits(id, splits)` | owner | Replaces the split while nobody has paid. |
| `pay(id, payer)` | client | Moves `price` from the client to the contract with a SEP-41 `transfer`. |
| `claim(id, collaborator) -> i128` | collaborator | Pays a collaborator their share and returns the amount. |
| `refund(id)` | owner | Returns the money to the client as long as nobody has been paid. |
| `close(id)` | owner | Closes the delivery once all 10,000 bps were claimed. |
| `get_delivery(id) -> Delivery` | anyone | Full state of a delivery. |
| `list_by(owner) -> Vec<u64>` | anyone | Delivery ids for an owner, oldest first. |

A `Delivery` stores the owner, the price, the split, the hash of the terms, the status, the client, the claimed bps, how many collaborators were paid, how much was paid out, and the three dates.

## Deployed contracts (testnet)

| Contract | Address | Status |
| --- | --- | --- |
| Trato | `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` | **Live.** This is the one the demo reads and uses. Test TST token. |
| Trato, deployment 1 (historical, replaced by `CDVMCCOV…LR44E`) | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` | Historical: the end-to-end run with test USDC. |
| Demo USDC (SAC) | `CABWITPA3NBVCW3W4DRM3FS2F5FC44RX6VOHDVSYIOUYD6PSBDHSODPO` | Historical, from deployment 1. |
| Asset | `USDC:GBQA64BSBG6BJPKKZ7LLDS6264ZGNRZQ2R2AFBTILPV5TQ5JQ5S7AOCQ` | Historical, from deployment 1. |

Deployment 1 transactions:

| Step | Transaction |
| --- | --- |
| Deploy | [`6f7a359c…99432`](https://stellar.expert/explorer/testnet/tx/6f7a359c1785ec962824054afab75ff29c9f8053fdfc864dc1145763c2d99432) |
| `create_delivery` | [`5ee6fc86…885854`](https://stellar.expert/explorer/testnet/tx/5ee6fc8609401e762ed00fa5934877408985ee3df2b80a72932bafc64b885854) |
| `pay` | [`f9eee30e…63e56a`](https://stellar.expert/explorer/testnet/tx/f9eee30e44db0c6cc096abcee5264d91cf0912b8393907ba3a60126b7c63e56a) |
| `claim` (60%) | [`cc2fad79…67e744c`](https://stellar.expert/explorer/testnet/tx/cc2fad799edc76971039e2a9dd54ebceb6cbdb82429b24cd5eca0586c67e744c) |
| `claim` (40%) | [`49de4239…aadec47`](https://stellar.expert/explorer/testnet/tx/49de42397c7b9f13f456714ed02a07e910f55a42ebefcf761ad450d44aadec47) |
| `close` | [`738b4516…047a4db`](https://stellar.expert/explorer/testnet/tx/738b4516a21e0d3bbf5e2e3be7e9a7043f835b8d3fd7713108e21f263047a4db) |

The token in that first demo was a test USDC. The deployment that runs today uses TST, issued by the project for testnet. Any SEP-41 token works: the address is a constructor argument.

## Mainnet deployment

The same contract source is also deployed on Stellar mainnet, and the five functions the app uses were called from a browser page against it. This is a technical proof with a demo token that has no value: the app and the jury demo stay on testnet, and there is no audit.

| Piece | Address |
| --- | --- |
| Trato contract | [`CDRLNAL3…X6B5`](https://stellar.expert/explorer/public/contract/CDRLNAL3LHJJ5T7ZGIVZBODQ5GCDDCZP6RGHEZAGKAFNKLE5INLGX6B5) |
| TRATO issuer | [`GDZNWVMK…VGN2`](https://stellar.expert/explorer/public/account/GDZNWVMKPGWRSVYEF4K4PI3CFHXJAMSB6U4I5GFLVOSW4ALWO3YKVGN2) |
| TRATO token contract (SAC) | [`CBHWWV5I…VRQN`](https://stellar.expert/explorer/public/contract/CBHWWV5IZEKC6XPPRXQRGJZW6B3FCM423DHYUWEI3VD35GZX27VQVRQN) |

- The token is issued by the project itself: the TRATO asset, wrapped as the Stellar Asset Contract above, 7 decimals. It is not XLM, it is not USDC, and it has no market.
- The accounts were funded in XLM, which paid for creating them and for the network fees. The escrow itself never held XLM: every deposit, claim and refund in mainnet moved TRATO.
- What ran, with the exact amounts, all from the project's own account on 20/12 between 16:31 and 16:45 UTC: five deliveries of 1,00 TRATO each, 2,60 TRATO claimed, 2,00 TRATO refunded. The contract holds 0,00 TRATO today.
- One of those calls, for anyone who wants to check it: [`3bcf4852…8418`](https://stellar.expert/explorer/public/tx/3bcf48526258c01e7bf56461b71e1b991dd4f1ddce1d5de04f1ff4a1da908418), `create_delivery` for 1,00 TRATO with the 60/40 split.
- The page that connects a wallet and calls the five functions: <https://rfacuuu.github.io/trato/mainnet.html>
- Every function, with the frontend component and its transaction: [docs/mainnet-deploy.md](docs/mainnet-deploy.md).
- The Vault contract is testnet only: it is not part of the mainnet deployment.

## Run it locally

### One command

```bash
./run.sh
```

It runs `cargo test --workspace` and then serves the same static app that is on GitHub Pages at <http://localhost:8080/trato/app/proyectos/>, reading Stellar testnet over RPC. No wallet, no keys, no accounts. `./run.sh test` runs only the Rust tests; `./run.sh build` builds the contract wasm. It needs Rust and Python 3; Stellar CLI 30+ only for `build` and for deploying your own copy.

### The manual steps

Requirements: stable Rust with the `wasm32v1-none` target, and Stellar CLI 30 or newer.

```bash
rustup target add wasm32v1-none
stellar contract build
cargo test
```

Deploy your own copy and run a delivery end to end:

```bash
# a throwaway testnet identity, funded by friendbot
stellar keys generate me --network testnet --fund

CONTRACT=$(stellar contract deploy \
 --wasm target/wasm32v1-none/release/trato.wasm \
 --source me --network testnet \
 -- --token)

stellar contract invoke --id $CONTRACT --source me --network testnet -- \
 create_delivery \
 --owner $(stellar keys address me) \
 --price 1500000000 \
 --splits '[{"collaborator":"G…","bps":6000},{"collaborator":"G…","bps":4000}]' \
 --metadata_hash 6a1646a8ba008057e107afd84fa2d1d6fb1c97d3dda60ae3cab3dac34cd5af98

stellar contract invoke --id $CONTRACT --source --network testnet -- \
 pay --id 1 --payer $(stellar keys address client)
```

`examples/delivery-metadata.json` is the document whose SHA-256 is the demo's `metadata_hash`.

## Stellar tools we use

The demo runs on Stellar testnet, and the main contract is also deployed on mainnet (see [Mainnet deployment](#mainnet-deployment)). These are the pieces of the ecosystem in use today, with the real addresses.

| Tool | Where it lives | What we use it for |
| --- | --- | --- |
| **Soroban** (smart contract) | `contracts/trato`, Rust with `soroban-sdk` 30 | The whole deal: price, split in basis points, client deposit, each collaborator's claim, close and refund. |
| **Stellar Asset Contract (SAC)** | the demo's `TST` token | The contract holds no balances of its own: it calls SEP-41 `transfer` on the asset's SAC. Changing currency means changing the address the constructor receives. |
| **Soroban RPC** | `https://soroban-testnet.stellar.org` | Reading `get_delivery` and `list_by`, simulating, preparing and submitting every transaction, and building the history with `getEvents`. Used by the browser and by the worker. |
| **Stellar SDK for JavaScript** (`@stellar/stellar-sdk` 14.6.1) | `web/` and `worker/` | `Contract`, `TransactionBuilder`, `simulateTransaction`, `prepareTransaction`, `sendTransaction` and `Keypair`. |
| **Horizon** | `https://horizon-testnet.stellar.org` | Classic accounts only: reading an address's balance and submitting the operations that create and issue the test asset. |
| **Wallets: Freighter, xBull and Albedo** | `docs/contract.html` | Connecting the wallet, showing address and balance, and signing for real from the browser: Freighter with `signTransaction`, xBull with `signXDR`, Albedo with the `tx` intent. |
| **Stellar CLI 30 or newer** | build and deploy | `stellar contract build`, `deploy` and `invoke`, plus `stellar keys generate --fund` for testnet identities. |
| **Friendbot** | test accounts | Funds every throwaway testnet account. |
| **Stellar Expert** | README and app links | Public verification: anyone can open the contract or a transaction and check that it happened. |
| **GitHub Actions** | `.github/workflows/ci.yml` | `cargo test --workspace` (30 tests for the deals contract and 6 for the vault) on every push and every pull request. |

### Real addresses (testnet)

| What | Address |
| --- | --- |
| Trato contract, live (the one the demo uses) | `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` |
| Trato, first deployment (historical, the full run with test USDC; today the contract is `CDVMCCOV…LR44E`) | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` |
| Demo token, TST (the asset's SAC) | `CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI` |
| Test USDC, SAC (historical) | `CABWITPA3NBVCW3W4DRM3FS2F5FC44RX6VOHDVSYIOUYD6PSBDHSODPO` |
| Test USDC, asset | `USDC:GBQA64BSBG6BJPKKZ7LLDS6264ZGNRZQ2R2AFBTILPV5TQ5JQ5S7AOCQ` |
| The Vault (17/12 express challenge) | `CCU5XT5NMF4DVZNEXTN4SH37EHOMGOFHXOGOGDH4OKCM7W7CWV5EOWHC` |
| RPC | `https://soroban-testnet.stellar.org` |

The demo app signs with the test accounts from the worker, so a jury member gets in without a wallet. The real wallet is used in `contract.html`, which reads the chain and signs the Vault's `claim`.

### What we do not use, and why

Anchors and SEP-24/SEP-31 (fiat on and off ramps) and the Stellar Disbursement Platform are out of scope. The demo runs on testnet with a test token; the main contract is also deployed on mainnet, described in [Mainnet deployment](#mainnet-deployment), and what is missing there is the audit: it is technical proof with a demo token, not a product for real money.

## Design decisions

- **The token is fixed per deployment.** `create_delivery` does not take a token: it is set once in the constructor and every delivery in that deployment settles in the same asset. The call stays short and the contract's accounting stays simple.
- **The split is basis points that add up to 10,000.** Integers, no floating point anywhere near money, and because the sum is checked, a delivery that cannot be paid in full cannot be created.
- **Claims are pull.** The contract never loops over collaborators to push money at them: each one claims their share, so a delivery with a collaborator who never shows up still closes for the rest.
- **The last one takes the rounding.** Integer division can leave a stray stroop; the last claim transfers whatever balance is left, so a closed delivery holds nothing.
- **`refund` only before the first claim.** Once a collaborator has been paid, the owner cannot pull the money out: a partial refund would need another function and another set of books.
- **The brief is a 32-byte hash.** The contract stores a hash, not a document, so the terms can live anywhere (a PDF, a commit, a Notion page) and anyone can check that the hash matches.

## Status and limits

- The app and the jury demo run on testnet, with a test token and no real money. The mainnet deployment ran the same five functions on real Stellar mainnet, with a token the project issued and no market: real network, real transactions, token without value. Not audited.
- 36 tests: 30 for the deals contract, including every error path and the edges, and 6 for the vault (`cargo test`), and CI on every push to `main`.
- The app reads the chain and builds the calls; signing from the app happens today with the demo accounts through the worker.
- The ten-collaborator cap is the app's, not the contract's: `create_delivery` accepts any number of splits that add up to 10,000 bps, and the gateway the app signs through rejects more than ten before it builds the transaction.
- Two versions are running. The mainnet contract is the one that matches the source in this repo, including `expires_at` as the fifth argument of `create_delivery`. The testnet contract the app and the demo use is an earlier deployment, without that fifth argument.
- No hay plazo de silencio: si el cliente deja de responder, el colaborador no cobra solo. La plata queda en el contrato hasta que alguien firme un cobro o el dueño devuelva.
- No hay tramos dentro de una entrega. Una entrega es un monto con un reparto; un proyecto por etapas son varias entregas, cada una con su pago.
- No hay estado de disputa ni árbitro. La única protección es que el dueño puede devolver el pago completo hasta el primer cobro; después de eso, cada colaborador cobra lo suyo y el dueño cierra.
- `STATUS.md` has the detail of what is done and what is missing, including the OpenClaw integration.

## The app: you describe the deal and the screen draws itself

At **https://rfacuuu.github.io/trato/app/** the deal is not filled into a form: you tell it in words and the model answers with the screen. Price, split with each person's bar, terms, and the block with the exact contract call (`create_delivery` with stroops and basis points already converted).

It is built with **OpenUI**: the model does not write paragraphs, it writes OpenUI Lang, and a library of eleven components of our own (`Sheet`, `Money`, `Split`, `Share`, `Facts`, `Row`, `Steps`, `Call`, `Note`, `Actions`, `Button`) draws it as it arrives.

- **Screens are generated live.** You write the deal, the app asks OpenUI Gateway for the screen and the renderer builds it while the model is still writing.
- **The model does not invent delivery data.** The app reads `get_delivery(1)` from the contract in the browser over Soroban RPC and passes that JSON to the model, which can only use those values.
- **The key is not in the page.** Between the app and Gateway there is a Cloudflare Worker (`worker/`, deployed at https://trato-gateway.facundoromero.workers.dev) that keeps the key as a secret, only accepts requests from `rfacuuu.github.io`, and limits size, model and rate.
- **It also works without the proxy:** if the page is built without `NEXT_PUBLIC_GATEWAY_PROXY`, the *model* button accepts your own key that stays in that browser, and as a last resort it falls back to the pre-written screens in `web/src/lib/screens.json`, so the demo never goes blank.

```bash
cd web
npm install
NEXT_PUBLIC_BASE_PATH= npm run dev # http://localhost:3000
sh scripts/build.sh # export estático en web/out, con base /trato/app y su version.json
rm -rf ../docs/app && cp -r out ../docs/app # lo que sirve GitHub Pages
```

`/preview` shows the component library rendered from hand-written OpenUI Lang, with no model in between.

## API and webhooks for studios

The gateway exposes the same signature the app uses, so a studio can create deliveries from its own
system and get a notification when the client deposits, when a collaborator claims and when the deal closes.

```bash
TOKEN=$(curl -s -X POST https://trato-gateway.facundoromero.workers.dev/login \
  -H 'content-type: application/json' -d '{"usuario":"…","clave":"…"}' | jq -r .token)

curl -s -X POST https://trato-gateway.facundoromero.workers.dev/api/deliveries \
  -H "Authorization: Bearer $TOKEN" -H 'content-type: application/json' \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{"title":"Landing SaltaDev","price":"450,00","splits":[{"address":"G…","bps":6000},{"address":"G…","bps":4000}]}'

curl -s -X POST https://trato-gateway.facundoromero.workers.dev/api/webhooks \
  -H "Authorization: Bearer $TOKEN" -H 'content-type: application/json' \
  -d '{"url":"https://estudio.example/trato"}'
```

Every notification carries `X-Trato-Signature: sha256=<hmac of the body>` so the studio can check it
came from here. The full reference (bodies, errors, limits and signature) is in
[`docs/API.md`](docs/API.md), and the summary for agents in [`docs/llms.txt`](docs/llms.txt) and
[`AGENTS.md`](AGENTS.md).

## In the app

- **Prices in pesos.** Every TST amount shows its peso equivalent next to it, using the blue rate the
  worker caches for ten minutes (`GET /rates`). If the provider does not answer, the app says the
  reference is stale instead of making up a number.
- **Portable reputation.** An account's record (closed deliveries, deposits, distinct clients, total
  paid out) is read from the chain and shared with a link: `/app/reputacion/?cuenta=G…`. There is no
  index of ours in between.
- **Batch claims.** If several deposited deliveries have a share still unclaimed, "Cobrar todo" signs
  them in order. It is one signature per delivery because the contract pays one account at a time; the
  sequence skips what was already claimed and stops if the network does not confirm.
- **Idempotency.** The app sends one `Idempotency-Key` per intent and the worker stores the hash that
  already went out: a retry returns the same transaction instead of signing another one. Before
  signing it checks the delivery's real state, so a second deposit or a second claim is explained in
  plain language instead of failing in the contract.
- **Role onboarding.** On the way in, the app asks whether you are the client or on the team: that
  changes the vocabulary and the order of Projects. It does not change permissions. Technical detail
  (contract, hash) stays under "Technical options".

## What the evidence checker still needs

The checker (recomputing the hash of a delivered file and comparing it with the one on chain) cannot
be closed yet: the contract has **one** 32-byte field (`metadata_hash`) and the app uses it for the
delivery's name. Comparing a file needs a second field in the contract, or giving up the name on
chain. It is left for after the submit: it is a new contract.

## Stack

- **Contract:** Rust and Soroban, with Stellar CLI 30+.
- **Web:** Next.js exported to GitHub Pages; screens are drawn with OpenUI and eleven components of our own.
- **Worker:** Cloudflare, keeps the model key.
- **Agents:** OpenClaw integration (skill, 6-tool MCP server and console) in `openclaw/`, branch `feat/openclaw-agent`.

## License

MIT.
