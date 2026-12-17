# Trato — estado del build 1

Actualizado el 17 de diciembre de 2026. Todo en **testnet**, nada en mainnet, no se gastó plata y no se firmó nada por vos.

## Lo que está hecho

- Contrato Soroban en Rust con las funciones pedidas más un constructor: `create_delivery`, `set_splits`, `pay`, `claim`, `refund`, `close`, `get_delivery`, `list_by`.
- 12 tests que pasan (`cargo test`), incluidos los casos de error: precio inválido, splits que no suman 10.000, colaborador duplicado, doble claim, claim antes de pagar, refund después de un claim, close antes de que todos cobren.
- CI en GitHub Actions que corre `cargo test` en cada push a `main`.
- Deploy a testnet con `stellar contract deploy` y una entrega corrida de punta a punta: crear → pagar → dos claims → cerrar.
- Página de demo leyendo la entrega en vivo desde Soroban RPC: https://rfacuuu.github.io/trato/
- Conexión de wallet en la demo (Freighter, xBull, Albedo): pide la clave pública, detecta la red y muestra la dirección y el saldo leídos de Horizon. No firma ni manda transacciones.
- Repo público: https://github.com/rfacuuu/trato

## Direcciones y transacciones (testnet)

| Qué | Valor |
| --- | --- |
| Contrato Trato | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` |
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

1. Conectar el repo en Stellar Passport con tu cuenta de GitHub (rfacuuu). Es requisito de Build Your Bridge: sin perfil de builder con GitHub conectado quedás descalificado.
2. Revisar si quedaste inscripto en Build Your Bridge. Los registros figuraban del 30 nov al 7 dic.
3. Crear el BUIDL de Full Orbit en DoraHacks y enviarlo antes del 29 dic 20:00 UTC.
4. Video demo y posteo: opcionales en Full Orbit; quedan para vos, no los publiqué.
5. No hay auditoría y el contrato no está pensado para plata real todavía.

## Pasos exactos para presentarlo

### Full Orbit (DoraHacks) — cierra el 29/12 20:00 UTC (17:00 ART)

1. Entrá a https://dorahacks.io/hackathon/stellar-hacks-full-orbit con tu cuenta (ya estás registrado).
2. Botón de envío de BUIDL. Completá: nombre **Trato**, descripción corta, repo público `https://github.com/rfacuuu/trato`, link de la demo `https://rfacuuu.github.io/trato/`, contract ID `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` y la tx de ejemplo `f9eee30e44db0c6cc096abcee5264d91cf0912b8393907ba3a60126b7c63e56a`.
3. Guardá como borrador, revisá y enviá. DoraHacks pide el link de GitHub del proyecto: el repo tiene que seguir público.

### Build Your Bridge (Stellar Passport + Rise In) — submission hasta el 20/12

1. Entrá a https://stellarpassport.xyz y creá tu perfil de builder (passkey) o entrá al que tengas. Conectá GitHub `rfacuuu` en el perfil. Este paso es obligatorio y es tuyo: necesita tu cuenta.
2. En el perfil, vinculá el repo `https://github.com/rfacuuu/trato`.
3. En Rise In, https://www.risein.com/programs/build-your-bridge-hackathon: si no estás registrado, la página muestra el registro abierto hasta el 21/12, pero el cronograma del evento decía 30 nov – 7 dic. Confirmá ahí mismo antes de mandar.
4. Enviá la submission antes del 20/12 con el repo, un pitch corto y, si querés, el link de la demo.

### Ship It Argentina (BAF × Stellar)

- En curso hasta el 20/12. El repo ya está conectado y las misiones se reclaman desde https://www.thebafnetwork.com/hackathons/ar/ship-it/cuenta (detalle en la sección "Ship It Argentina" más arriba).
