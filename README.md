**Acceso para jurados:** https://rfacuuu.github.io/trato/app/proyectos/ — se habilita el 20/12 a las 10:00 en el selector de cuentas de la entrada. Adentro hay tres tratos ya armados en Stellar testnet: uno esperando depósito, uno depositado y uno listo para cobrar y cerrar.

# Trato

**El cliente paga en USDC y la plata queda en un contrato hasta que la entrega se hace. El reparto entre los socios queda en la cadena.**

[![CI](https://github.com/rfacuuu/trato/actions/workflows/ci.yml/badge.svg)](https://github.com/rfacuuu/trato/actions/workflows/ci.yml)
![Stellar testnet](https://img.shields.io/badge/Stellar-testnet-7d00ff?logo=stellar&logoColor=white)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)

[Probar la demo](https://rfacuuu.github.io/trato/app/proyectos/) · [Video de 90 s](https://rfacuuu.github.io/trato/trato-demo-voz.mp4) · [Contrato activo](https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E) · [La Bóveda](docs/BOVEDA.md) · [Estado del build](STATUS.md)

![La demo leyendo la entrega #1 del contrato de Trato en Stellar testnet](docs/screenshot.png)

## Hacia dónde va

Trato no es una herramienta para gente que ya sabe de cripto. La idea es llevar la blockchain al público masivo: que un estudio chico o un freelancer cobre en dólares y reparta el trabajo sin tener que aprender qué es una wallet, un gas fee o un explorador. La cadena tiene que estar, pero abajo: se ve cuando alguien la quiere ver, no en la puerta de entrada.

El otro paso es Android. No un dashboard con veinte widgets: una app que se sienta un producto terminado, con pocas cosas y bien hechas, que alguien pueda abrir, cobrar y cerrar sin manual. La medida de si algo entra es esa: si suma a esa sensación de producto, entra; si es una pantalla más para mostrar que el sistema puede hacer algo, no.

## Qué es

Un estudio o un freelancer publica una entrega con un precio y un reparto entre los que hicieron el trabajo. El cliente paga en USDC y la plata queda en un contrato de Soroban hasta que la entrega se hace: cada socio reclama su parte, el dueño cierra la entrega y todo el historial queda público en la cadena.

Es para estudios chicos y freelancers que cobran en dólares y reparten el trabajo entre dos o tres personas. El cliente se lleva un comprobante que puede verificar, los socios cobran sin tener que confiar en el que juntó la plata, y la entrega deja un registro público de que se pagó: lo que debería ser una factura.

El cliente no necesita una wallet con saldo: firma un solo `pay` y el contrato hace el resto.

## Cómo funciona

| Estado | Cómo se llega | Qué significa |
| --- | --- | --- |
| `Created` | `create_delivery` | Precio, reparto y hash de los términos quedan fijados. Nadie pagó todavía. |
| `Paid` | `pay` | El USDC del cliente está en el contrato. Los socios ya pueden reclamar. |
| `Closed` | `close` | Se reclamaron los 10.000 puntos básicos y se pagó todo. |
| `Refunded` | `refund` | El dueño devolvió la plata antes de que nadie reclamara. |

El camino feliz: el dueño crea la entrega, el cliente paga, cada socio reclama su parte y el dueño la cierra. Cada paso es una transacción firmada, así que cliente, dueño y socios tienen prueba de lo que pasó sin preguntarle a nadie.

```mermaid
sequenceDiagram
    participant D as Dueño
    participant C as Cliente
    participant T as Contrato
    participant S as Socio
    D->>T: create_delivery(price, splits, hash)
    C->>T: pay(id)
    Note over T: El USDC queda retenido
    S->>T: claim(id)
    T-->>S: su parte, en puntos básicos
    D->>T: close(id) con el 100% reclamado
    opt Antes del primer claim
        D->>T: refund(id)
        T-->>C: vuelve el USDC
    end
```

## Qué se lanza el 20/12

Para Ship It Argentina (BAF × Stellar):

- La demo con wallet: crear una entrega, pagar en USDC y que cada socio reclame su parte en testnet, firmando desde el navegador.
- La pantalla de la entrega leída en vivo del contrato, sin backend.
- El video de 90 segundos con el cobro completo.
- Queda afuera: mainnet y auditoría. Todo corre en testnet con un token de prueba.

Hoy hay dos caminos: la app (`/app/`) firma de verdad en testnet con las cuentas del demo, que firma el gateway; y `contract.html` lee la cadena y conecta la wallet (Freighter, xBull, Albedo) para mostrar dirección y saldo y preparar la llamada exacta, sin firmar. La pantalla de la Bóveda sí firma su `claim`.

## Probalo

- **Demo:** https://rfacuuu.github.io/trato/ — se recorre sin wallet.
- **La app:** https://rfacuuu.github.io/trato/app/proyectos/ — entrar, crear una entrega, pagar y cobrar; cada paso es una transacción firmada en testnet.
- **Reputación de una cuenta, sin login:** https://rfacuuu.github.io/trato/app/reputacion/?cuenta=GB26UMBVJSR36WFIJJKAT7W2RRLUM75KAUF7ZKOROJFMYGAJGC6WDGHI
- **Video (90 s, con voz):** https://rfacuuu.github.io/trato/trato-demo-voz.mp4
- **Contrato activo en testnet:** [`CDVMCCOV…LR44E`](https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E). La entrega #1 se corrió de punta a punta: crear → pagar → dos claims → cerrar (transacciones abajo).
- **La Bóveda**, el reto express del 17/12: [docs/BOVEDA.md](docs/BOVEDA.md)

## El contrato

Todas las funciones viven en `contracts/trato/src/lib.rs`.

| Función | Quién firma | Qué hace |
| --- | --- | --- |
| `__constructor(token)` | deployer | Guarda el token SEP-41 que usan todas las entregas de este despliegue. |
| `create_delivery(owner, price, splits, metadata_hash) -> u64` | dueño | Crea una entrega y devuelve su id. Los `splits` tienen que sumar 10.000 bps. |
| `set_splits(id, splits)` | dueño | Reemplaza el reparto mientras nadie pagó. |
| `pay(id, payer)` | cliente | Mueve `price` del cliente al contrato con `transfer` SEP-41. |
| `claim(id, collaborator) -> i128` | socio | Le paga su parte a un socio y devuelve el monto. |
| `refund(id)` | dueño | Devuelve la plata al cliente mientras no se le haya pagado a nadie. |
| `close(id)` | dueño | Cierra la entrega cuando se reclamaron los 10.000 bps. |
| `get_delivery(id) -> Delivery` | cualquiera | Estado completo de una entrega. |
| `list_by(owner) -> Vec<u64>` | cualquiera | Ids de las entregas de un dueño, de la más vieja a la más nueva. |

Una `Delivery` guarda el dueño, el precio, el reparto, el hash de los términos, el estado, el cliente, los bps reclamados, cuántos socios cobraron, cuánto se pagó y las tres fechas.

## Contratos desplegados (testnet)

| Contrato | Dirección | Estado |
| --- | --- | --- |
| Trato | `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` | **Activo.** Es el que lee y usa la demo. Token TST de prueba. |
| Trato, despliegue 1 | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` | Histórico: la corrida de punta a punta en USDC de prueba. |
| USDC del demo (SAC) | `CABWITPA3NBVCW3W4DRM3FS2F5FC44RX6VOHDVSYIOUYD6PSBDHSODPO` | Histórico, del despliegue 1. |
| Asset | `USDC:GBQA64BSBG6BJPKKZ7LLDS6264ZGNRZQ2R2AFBTILPV5TQ5JQ5S7AOCQ` | Histórico, del despliegue 1. |

Transacciones del despliegue 1:

| Paso | Transacción |
| --- | --- |
| Deploy | [`6f7a359c…99432`](https://stellar.expert/explorer/testnet/tx/6f7a359c1785ec962824054afab75ff29c9f8053fdfc864dc1145763c2d99432) |
| `create_delivery` | [`5ee6fc86…885854`](https://stellar.expert/explorer/testnet/tx/5ee6fc8609401e762ed00fa5934877408985ee3df2b80a72932bafc64b885854) |
| `pay` | [`f9eee30e…63e56a`](https://stellar.expert/explorer/testnet/tx/f9eee30e44db0c6cc096abcee5264d91cf0912b8393907ba3a60126b7c63e56a) |
| `claim` (60%) | [`cc2fad79…67e744c`](https://stellar.expert/explorer/testnet/tx/cc2fad799edc76971039e2a9dd54ebceb6cbdb82429b24cd5eca0586c67e744c) |
| `claim` (40%) | [`49de4239…aadec47`](https://stellar.expert/explorer/testnet/tx/49de42397c7b9f13f456714ed02a07e910f55a42ebefcf761ad450d44aadec47) |
| `close` | [`738b4516…047a4db`](https://stellar.expert/explorer/testnet/tx/738b4516a21e0d3bbf5e2e3be7e9a7043f835b8d3fd7713108e21f263047a4db) |

El token es un USDC de prueba emitido para esta demo. Cualquier token SEP-41 sirve: la dirección es un argumento del constructor.

## Correr en local

Requisitos: Rust estable con el target `wasm32v1-none` y Stellar CLI 30 o más nuevo.

```bash
rustup target add wasm32v1-none
stellar contract build
cargo test
```

Desplegá tu propia copia y corré una entrega de punta a punta:

```bash
# una identidad de testnet descartable, fondeada por friendbot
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

`examples/delivery-metadata.json` es el documento cuyo SHA-256 es el `metadata_hash` de la demo.

## Herramientas de Stellar que usamos

Trato corre en Stellar testnet. Estas son las piezas del ecosistema que están en uso hoy, con las direcciones reales.

| Herramienta | Dónde vive | Para qué la usamos |
| --- | --- | --- |
| **Soroban** (contrato inteligente) | `contracts/trato`, Rust con `soroban-sdk` 30 | Todo el trato: precio, reparto en puntos básicos, depósito del cliente, cobro de cada socio, cierre y devolución. |
| **Stellar Asset Contract (SAC)** | el token `TST` de la demo | El contrato no lleva saldos propios: llama `transfer` SEP-41 sobre el SAC del activo. Cambiar de moneda es cambiar la dirección que recibe el constructor. |
| **Soroban RPC** | `https://soroban-testnet.stellar.org` | Leer `get_delivery` y `list_by`, simular, preparar y enviar cada transacción, y armar el historial con `getEvents`. Lo usan el navegador y el worker. |
| **Stellar SDK para JavaScript** (`@stellar/stellar-sdk` 14.6.1) | `web/` y `worker/` | `Contract`, `TransactionBuilder`, `simulateTransaction`, `prepareTransaction`, `sendTransaction` y `Keypair`. |
| **Horizon** | `https://horizon-testnet.stellar.org` | Solo para cuentas clásicas: leer el saldo de una dirección y mandar las operaciones que crean y emiten el activo de prueba. |
| **Wallets: Freighter, xBull y Albedo** | `docs/contract.html` | Conectar la wallet, mostrar dirección y saldo, y firmar de verdad desde el navegador: Freighter con `signTransaction`, xBull con `signXDR`, Albedo con el intent `tx`. |
| **Stellar CLI 30 o más nuevo** | build y despliegue | `stellar contract build`, `deploy` e `invoke`, y `stellar keys generate --fund` para las identidades de testnet. |
| **Friendbot** | cuentas de prueba | Fondea cada cuenta descartable de testnet. |
| **Stellar Expert** | links del README y de la app | Verificación pública: cualquiera abre el contrato o una transacción y comprueba que pasó. |
| **GitHub Actions** | `.github/workflows/ci.yml` | `cargo test --workspace` (15 tests del contrato de tratos y 6 de la bóveda) en cada push y en cada pull request. |

### Direcciones reales (testnet)

| Qué | Dirección |
| --- | --- |
| Contrato de Trato, activo (el que usa la demo) | `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` |
| Trato, primer despliegue (la corrida completa en USDC de prueba) | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` |
| Token de la demo, TST (el SAC del activo) | `CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI` |
| USDC de prueba, SAC (histórico) | `CABWITPA3NBVCW3W4DRM3FS2F5FC44RX6VOHDVSYIOUYD6PSBDHSODPO` |
| USDC de prueba, activo | `USDC:GBQA64BSBG6BJPKKZ7LLDS6264ZGNRZQ2R2AFBTILPV5TQ5JQ5S7AOCQ` |
| La Bóveda (reto express del 17/12) | `CCU5XT5NMF4DVZNEXTN4SH37EHOMGOFHXOGOGDH4OKCM7W7CWV5EOWHC` |
| RPC | `https://soroban-testnet.stellar.org` |

La app de la demo firma con las cuentas de prueba desde el worker, así el jurado entra sin wallet. La wallet real se usa en `contract.html`, que lee la cadena y firma el `claim` de la Bóveda.

### Lo que no usamos, y por qué

Anchors y SEP-24/SEP-31 (rampa a pesos), Stellar Disbursement Platform y mainnet quedan afuera: todo corre en testnet con un token de prueba y sin auditoría.

### In English

**Stellar tools used:** a Soroban smart contract (Rust, `soroban-sdk` 30) at `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E`; the Stellar Asset Contract of the demo token (`CA3H7CUK…W6QI`), called through the SEP-41 `transfer` interface; Soroban RPC (`soroban-testnet.stellar.org`) from the browser and from a Cloudflare Worker, both with `@stellar/stellar-sdk` 14.6.1; Horizon testnet for classic account and asset operations; Freighter, xBull and Albedo wallets in `contract.html` for real browser signing; Stellar CLI 30+ for build, deploy and invoke; Friendbot for test accounts; Stellar Expert for public verification; and GitHub Actions for the test suite on every push.

## Decisiones de diseño

- **El token es fijo por despliegue.** `create_delivery` no recibe token: se fija una vez en el constructor y todas las entregas de ese despliegue liquidan en el mismo activo. La llamada queda corta y la contabilidad del contrato, simple.
- **El reparto son puntos básicos que suman 10.000.** Enteros, sin coma flotante en plata, y con el chequeo de suma una entrega que no se puede pagar entera no se puede crear.
- **El cobro es pull.** El contrato nunca recorre a los socios para empujarles plata: cada uno reclama su parte, así una entrega con un socio que no aparece igual se cierra para el resto.
- **El último se lleva el redondeo.** La división entera puede dejar un stroop suelto; el último claim transfiere el saldo que queda, así una entrega cerrada no deja nada adentro.
- **`refund` solo antes del primer claim.** Una vez que un socio cobró, el dueño no puede sacar la plata: una devolución parcial necesitaría otra función y otra contabilidad.
- **El brief es un hash de 32 bytes.** El contrato guarda un hash y no un documento, así los términos pueden vivir en cualquier lado (un PDF, un commit, una página de Notion) y cualquiera puede verificar que el hash coincide.

## Estado y límites

- Testnet, token de prueba, sin plata real. No auditado.
- 12 tests del contrato y 6 de la bóveda (`cargo test`), y CI en cada push a `main`.
- La demo lee la cadena y arma las llamadas; firmar desde la app es el paso del 20/12.
- `STATUS.md` tiene el detalle de lo hecho y lo que falta, incluida la integración con OpenClaw.

## La app: describís el trato y la pantalla se dibuja

En **https://rfacuuu.github.io/trato/app/** el trato no se carga en un formulario: se cuenta con palabras y el modelo responde con la pantalla. Precio, reparto con la barra de cada uno, términos y el bloque con la llamada exacta al contrato (`create_delivery` con los stroops y los puntos básicos ya convertidos).

Está construida con **OpenUI**: el modelo no escribe párrafos, escribe OpenUI Lang, y una librería de once componentes propios (`Sheet`, `Money`, `Split`, `Share`, `Facts`, `Row`, `Steps`, `Call`, `Note`, `Actions`, `Button`) la dibuja a medida que llega.

- **Las pantallas se generan en vivo.** Escribís el trato, la app le pide la pantalla a OpenUI Gateway y el renderer la arma mientras el modelo la escribe.
- **Los datos de la entrega no los inventa el modelo.** La app lee `get_delivery(1)` del contrato desde el navegador por Soroban RPC y le pasa ese JSON al modelo, que solo puede usar esos valores.
- **La key no está en la página.** Entre la app y Gateway hay un Worker de Cloudflare (`worker/`, desplegado en https://trato-gateway.facundoromero.workers.dev) que guarda la key como secret, solo acepta pedidos desde `rfacuuu.github.io` y limita tamaño, modelo y frecuencia.
- **Sin proxy también anda:** si la página se compila sin `NEXT_PUBLIC_GATEWAY_PROXY`, el botón *modelo* acepta una key propia que queda en ese navegador, y como último recurso caen las pantallas ya escritas de `web/src/lib/screens.json`, para que la demo nunca quede en blanco.

```bash
cd web
npm install
NEXT_PUBLIC_BASE_PATH= npm run dev # http://localhost:3000
NEXT_PUBLIC_BASE_PATH=/trato/app npm run build
cp -r out/. ../docs/app/ # publicar en GitHub Pages
```

`/preview` muestra la librería de componentes renderizada desde OpenUI Lang escrito a mano, sin modelo en el medio.

## API y webhooks para estudios

El gateway expone la misma firma que usa la app, así un estudio puede crear entregas desde su
sistema y recibir un aviso cuando el cliente deposita, cuando un socio cobra y cuando se cierra.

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

Cada aviso lleva `X-Trato-Signature: sha256=<hmac del cuerpo>` para que el estudio compruebe que
sale de acá. La referencia completa (cuerpos, errores, límites y firma) está en
[`docs/API.md`](docs/API.md), y el resumen para agentes en [`docs/llms.txt`](docs/llms.txt) y
[`AGENTS.md`](AGENTS.md).

## En la app

- **Precio en pesos.** Cada monto en TST muestra al lado su equivalente en pesos con la cotización
  del blue, que el worker cachea diez minutos (`GET /rates`). Si el proveedor no contesta, se dice
  que la referencia quedó vieja en vez de inventar un número.
- **Reputación portable.** La constancia de una cuenta (entregas cerradas, depósitos, clientes
  distintos, total cobrado) se lee de la cadena y se comparte con un link: `/app/reputacion/?cuenta=G…`.
  No hay índice nuestro en el medio.
- **Cobro en lote.** Si hay varias entregas depositadas con una parte sin cobrar, "Cobrar todo" las
  firma en orden. Es una firma por entrega porque el contrato paga de a una cuenta; la secuencia
  saltea lo ya cobrado y se corta si la red no confirma.
- **Idempotencia.** La app manda una `Idempotency-Key` por intención y el worker guarda el hash que
  ya salió: un reintento devuelve la misma transacción en vez de firmar otra. Antes de firmar se
  mira el estado real de la entrega, así un segundo depósito o un segundo cobro se explican en
  castellano en vez de fallar en el contrato.
- **Onboarding por rol.** Al entrar, la app pregunta si sos cliente o del equipo: cambia el
  vocabulario y el orden de Proyectos. No cambia permisos. Lo técnico (contrato, hash) queda en
  "Opciones técnicas".

## Lo que le falta al verificador de evidencia

El verificador (recalcular el hash de un archivo entregado y compararlo con el de la cadena) todavía
no se puede cerrar: el contrato tiene **un solo** campo de 32 bytes (`metadata_hash`) y la app lo usa
para el nombre de la entrega. Para comparar un archivo hace falta un segundo campo en el contrato,
o resignar el nombre on-chain. Queda para después del submit: es un contrato nuevo.

## Stack

- **Contrato:** Rust y Soroban, con Stellar CLI 30+.
- **Web:** Next.js exportado a GitHub Pages; las pantallas se dibujan con OpenUI y once componentes propios.
- **Worker:** Cloudflare, guarda la key del modelo.
- **Agentes:** integración con OpenClaw (skill, servidor MCP de 6 herramientas y consola) en `openclaw/`, rama `feat/openclaw-agent`.

## Licencia

MIT.

## In English

Trato is escrow for creative work on Stellar. A studio publishes a delivery with a price and a split; the client pays USDC into a Soroban contract; each collaborator claims their share and the owner closes it. Everything runs on testnet with a test token and is not audited. Live demo, contract IDs and transactions are linked above.
