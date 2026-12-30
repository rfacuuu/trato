> **Actualización 30/12/2026 — la vista de demo y el README al día.** La lista de la app ya no muestra las entregas de prueba: de las 56 entregas que hay en el contrato, 37 son pruebas técnicas (auditorías, links de pago, caídas del SDK, wallets de prueba y copias del mismo trámite) y salen de una lista escrita a mano, entrega por entrega y con su motivo, en `web/src/lib/entregas-de-prueba.ts`. No es un filtro por nombre y no esconde nada: con "Ver también las de prueba" vuelven a la lista y al conteo de "Cobrar todo", cualquier entrega se abre igual por número, y el panel del dueño (`panel.html`) sigue mostrando todo, con las de prueba marcadas, porque es la vista de auditoría. El README y sus capturas se actualizaron al estado de hoy, con el bloque de entregas releído de la cadena y capturas nuevas de escritorio y de teléfono. El workspace tiene 36 tests: 30 del contrato de tratos y 6 de la bóveda. Build publicado en Pages: `1798595354`.

> **Actualización 28/12/2026, tarde — pago y cobro con wallet propia, verificados.** El link de pago público (`docs/pagar.html`) y el recibo (`docs/recibo.html`) están publicados, y la página de cobro (`docs/cobrar.html`) firma solo el `claim` con Varial, xBull o Albedo. La prueba de punta a punta la hizo el dueño del proyecto con su propia wallet: línea de confianza `0ef619ef…701e`, cobro de 1,40 TST `5e23acf8…2c56`, pago de 1,00 TST `4247edda…ac1b`, con el detalle en el README. Aprendizaje que quedó escrito en `AGENTS.md`: ni Varial ni Albedo firman `ChangeTrust` desde una página, así que el token se agrega a mano una vez y la página solo detecta si falta. También quedó declarado el trabajo previo en el README (repo creado el 16/12, nada antes del 14/12).

> **Actualización 28/12/2026 — Stellar Hacks: Full Orbit.** El mismo contrato también está desplegado en **mainnet** (`CDRLNAL3…X6B5`, con un token de demo sin valor y sin auditoría), y la app sigue leyendo el de **testnet**, `CDVMCCOV…LR44E`. El workspace tiene 36 tests: 30 del contrato de tratos y 6 de la bóveda. Lo de abajo es el estado al 18/12 y queda como historial; el resumen para el jurado y los contract IDs vigentes están en el README, sección *Full Orbit (14–29 Dec 2026)*.

# Trato — estado del build 1

Actualizado el 18 de diciembre de 2026. Todo en **testnet**, nada en mainnet, no se gastó plata y no se firmó nada por vos. Lo de abajo es historial: el estado vigente está en los bloques de arriba y en el README.

## Lo que está hecho

- Contrato Soroban en Rust con las funciones pedidas más un constructor: `create_delivery`, `set_splits`, `pay`, `claim`, `refund`, `close`, `get_delivery`, `list_by`.
- 12 tests que pasan (`cargo test`), incluidos los casos de error: precio inválido, splits que no suman 10.000, colaborador duplicado, doble claim, claim antes de pagar, refund después de un claim, close antes de que todos cobren.
- Segundo contrato, `contracts/vault` (la Bóveda), con `claim`, `rescue`, `top_up` y `reopen`, y 6 tests propios.
- Video de la demo con voz, 90 segundos: https://rfacuuu.github.io/trato/trato-demo-voz.mp4
- CI en GitHub Actions que corre `cargo test` en cada push a `main`.
- Deploy a testnet con `stellar contract deploy` y una entrega corrida de punta a punta: crear → pagar → dos claims → cerrar.
- Página de demo leyendo la entrega en vivo desde Soroban RPC: https://rfacuuu.github.io/trato/
- Conexión de wallet en la demo (Freighter, xBull, Albedo): pide la clave pública, detecta la red y muestra la dirección y el saldo leídos de Horizon. No firma ni manda transacciones.
- Repo público: https://github.com/rfacuuu/trato
- Integración con OpenClaw (rama `feat/openclaw-agent`): skill `trato-delivery`, servidor MCP con 6 herramientas y una pantalla mobile para aprobar la entrega. Probado contra el contrato en testnet con 16 tests y una entrega creada por la ruta del agente. Detalle en `openclaw/README.md`. No está publicado en ninguna hackathon todavía.

## OpenUI (Burn the Chat, cierra el 21/12 04:59 ART)

- **La app genera las pantallas en vivo.** Cada pregunta va a OpenUI Gateway y el renderer arma la pantalla mientras el modelo la escribe (streaming SSE). Antes la app comparaba la pregunta con pantallas ya escritas; eso quedó solo como respaldo.
- **La key no está en el repo ni en la página.** El camino limpio es el Worker de `worker/`: guarda la key como secret, solo acepta pedidos desde `rfacuuu.github.io`, limita cuerpo, modelo y frecuencia, y deja pasar el streaming. Probado en seco: 403 para orígenes ajenos, preflight 204, streaming OK.
- **Sin Worker** la página pide una key pegada a mano en el botón "modelo" (queda en ese navegador). Con el Worker, el jurado escribe un trato y ve la pantalla sin pegar nada.
- Probado contra el Gateway real: tres tratos distintos generados en 10 a 18 segundos, incluida la entrega #1 leída de la cadena.

## Ship It Argentina (estado al 18 de diciembre)

- **145 puntos, puesto #5 de 20 proyectos** a las 14:00. El challenge cierra el domingo 20 a las 23:59.
- **Misiones aprobadas: 8 de 11** (00 a 05, 07 y 08). Quedan Mano a mano (necesita a alguien de afuera), Pulido y Ship it.
- **Funciones aprobadas: claim, rescue, top_up y reopen**, +10 cada una. El tope es 5 por equipo, así que queda lugar para una más.
- **Contenido aprobado: una historia (+25).** El video de la demo con voz está entregado y en revisión.
- **La Bóveda quedó rechazada** con la observación "No se puede reclamar desde el chat": el link entregado abría la app nueva y no la pantalla de la bóveda. `docs/index.html` ahora rutea ese hash a `contract.html`.
- Video de la demo, 90 segundos con la voz de Facundo: https://rfacuuu.github.io/trato/trato-demo-voz.mp4

## La Bóveda (reto express del 17 de diciembre)

Contrato aparte, `contracts/vault`, que guarda XLM de testnet y lo entrega a quien presente el código. Cuatro funciones públicas y 6 tests en `contracts/vault/src/test.rs`:

```rust
pub fn claim(env: Env, claimant: Address, code: String) -> i128
pub fn rescue(env: Env, admin: Address) -> i128
pub fn top_up(env: Env, from: Address, amount: i128) -> i128
pub fn reopen(env: Env, admin: Address, code: String) -> bool
```

| Qué | Contrato | Transacciones |
| --- | --- | --- |
| Bóveda de la entrega | `CCU5XT5NMF4DVZNEXTN4SH37EHOMGOFHXOGOGDH4OKCM7W7CWV5EOWHC` | deploy y claim en el README |
| Instancia de `top_up` | `CACBSFER7LII3EF7LALZKCOEIBLJ2MZFN7767LTH7V5NUFEFAPJ6EEK` | [deploy](https://stellar.expert/explorer/testnet/tx/be0eef6334869987b9f52e4bc0520cd5e58309631da80e6ae68be7bb94a3f06e) · [top_up](https://stellar.expert/explorer/testnet/tx/4dff47ed03d91adffe95b2cf4228a21925f2b93e079c42a698655ba2763ccdd5) |
| Instancia de `reopen` | `CBPAMB67LSJQDLPPFLIZYUNZ4V4RE4VDEFUE54HAL554JCJK7GJTPRJL` | [deploy](https://stellar.expert/explorer/testnet/tx/236f425f2f9f6a4d2a780ea4aa8d630eaaf8bf2b7f71f7b0942253cd7af9fe53) · [reopen](https://stellar.expert/explorer/testnet/tx/eb3bbe4f56e252153f4c682633f7c9272e79a7f1b2300e8462b5c1346190133d) |

Las dos instancias se desplegaron desde una cuenta de testnet nueva fondeada con Friendbot, que es la que firma las llamadas.

## Direcciones y transacciones (testnet)

**App web y gateway actuales:** `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E`; token TST, SAC `CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI`. El despliegue y las transacciones de la tabla son históricos y pertenecen al contrato original, no a la app actual.

| Qué | Valor |
| --- | --- |
| Contrato Trato | `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` |
| Token USDC de la demo (SAC) | `CABWITPA3NBVCW3W4DRM3FS2F5FC44RX6VOHDVSYIOUYD6PSBDHSODPO` |
| Activo detrás | `USDC:GBQA64BSBG6BJPKKZ7LLDS6264ZGNRZQ2R2AFBTILPV5TQ5JQ5S7AOCQ` |
| Deploy | `6f7a359c1785ec962824054afab75ff29c9f8053fdfc864dc1145763c2d99432` |
| create_delivery | `5ee6fc8609401e762ed00fa5934877408985ee3df2b80a72932bafc64b885854` |
| pay | `f9eee30e44db0c6cc096abcee5264d91cf0912b8393907ba3a60126b7c63e56a` |
| claim 60% | `cc2fad799edc76971039e2a9dd54ebceb6cbdb82429b24cd5eca0586c67e744c` |
| claim 40% | `49de42397c7b9f13f456714ed02a07e910f55a42ebefcf761ad450d44aadec47` |
| close | `738b4516a21e0d3bbf5e2e3be7e9a7043f835b8d3fd7713108e21f263047a4db` |

Cuentas de testnet usadas (solo las públicas; las claves secretas quedaron en el entorno donde se hizo el deploy, no en el repo):

- owner `GA5FZOIFXWIQJXAZBVHPJGQEZNXEQWIW6DB632RLAMPTBFV3Q6PWOLO3`
- client `GD2W5EX5RI573NY3WJBDMEMZU7K3VHIYZVR3UE3WOOIQTDADUPHSKGCB`
- designer `GCQGABPJQ6QZ7SSEE46BBFJHZKFRNMMVL7DXONULVW4JF47CKKVVXY57`
- illustrator `GCSOEMMBR4OOWVNRRUUGLYYQ4Y7TD4HORNYJ7ZBTF475BS2QJZ53G4Q7`

## Ship It Argentina (BAF × Stellar)

- El challenge está **en curso**: edición Argentina, en línea, del **11 al 20 de diciembre de 2026**. El repo está registrado y conectado a la cuenta desde el 16/12, así que cada commit en `main` suma para el leaderboard.
- Misiones aprobadas al 17/12: 00 Conectá, 01 Primer mate, 02 Pase al toque, 03 Sin romper nada y 05 A la calle. La 07 (Vidriera) quedó enviada a revisión.
- Pendientes: 04 Billetera (la conexión de wallet ya está en la demo, falta la captura con la dirección conectada), 06 Mano a mano (que alguien de afuera la pruebe y deje su opinión en un issue del repo) y las misiones 08 a 10, que abren del 18 al 20.
- Leaderboard: https://www.thebafnetwork.com/hackathons/ar/ship-it/leaderboard

## Qué falta

1. **Crear el perfil de builder en Stellar Passport** (https://stellarpassport.xyz): entrar con passkey, conectar GitHub `rfacuuu` y vincular el repo `https://github.com/rfacuuu/trato`. Sin ese perfil quedás descalificado de Build Your Bridge. Es tuyo: necesita tu cuenta.
2. Crear el BUIDL de Full Orbit en DoraHacks y enviarlo antes del 29 dic 20:00 UTC.
3. Video demo y posteo: opcionales en Full Orbit; quedan para vos, no los publiqué.
4. No hay auditoría y el contrato no está pensado para plata real todavía.

## Pasos exactos para presentarlo

### Full Orbit (DoraHacks) — cierra el 29/12 20:00 UTC (17:00 ART)

1. Entrá a https://dorahacks.io/hackathon/stellar-hacks-full-orbit con tu cuenta (ya estás registrado).
2. Botón de envío de BUIDL. Completá: nombre **Trato**, descripción corta, repo público `https://github.com/rfacuuu/trato`, link de la demo `https://rfacuuu.github.io/trato/`, contract ID `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` y la tx de ejemplo `f9eee30e44db0c6cc096abcee5264d91cf0912b8393907ba3a60126b7c63e56a`.
3. Guardá como borrador, revisá y enviá. DoraHacks pide el link de GitHub del proyecto: el repo tiene que seguir público.

### Build Your Bridge (Stellar Passport + Rise In)

1. Entrá a https://stellarpassport.xyz, creá tu perfil de builder con passkey (te da una wallet Stellar propia, sin extensión) o usá el que tengas, y conectá GitHub `rfacuuu`. Este paso es obligatorio y es tuyo: necesita tu cuenta.
2. En el perfil, vinculá el repo `https://github.com/rfacuuu/trato`.
3. En Rise In, https://www.risein.com/programs/build-your-bridge-hackathon, la página muestra el registro abierto: confirmá ahí el cierre antes de mandar.
4. Enviá la submission con el repo, un pitch corto y, si querés, el link de la demo.

### Ship It Argentina (BAF × Stellar)

- En curso hasta el 20/12. El repo ya está conectado y las misiones se reclaman desde https://www.thebafnetwork.com/hackathons/ar/ship-it/cuenta (detalle en la sección "Ship It Argentina" más arriba).
