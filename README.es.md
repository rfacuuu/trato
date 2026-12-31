Read in English → [README.md](README.md)

## El camino del jurado, en 60 segundos

**Armá tu propio trato en treinta segundos, con tu wallet y sin cuenta:** <https://rfacuuu.github.io/trato/crear.html>. Elegís una plantilla de reparto, ponés el concepto y el precio, y la wallet firma el `create_delivery`. Al final te quedan el link de pago y el recibo de esa entrega.

Abajo, lo que ya corrió y se puede verificar sin firmar nada:

1. **El trato que espera el depósito (#50):** <https://rfacuuu.github.io/trato/pagar.html?id=50> — se ve el precio, el reparto entre colaboradores y el botón de pagar.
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
  #29 Paid       250,00 TST  60/40   pagada el 31/12, las dos partes se pueden cobrar
  #26 Paid       320,00 TST          depositada, falta cobrar
  #24 Closed     480,00 TST          cobrada al 100% y cerrada
  #52 Paid     1.200,00 TST          depositada, 1 de 3 colaboradores cobró
  #54 Paid       600,00 TST          pagada el 28/12, la del video
  #53 Paid       800,00 TST          pagada el 28/12
  #55 Paid        60,00 TST          cobrada entera por una cuenta que no es del proyecto
  #45 Paid         2,00 TST          cobro parcial del 70% desde la wallet de un colaborador
  #50 Created    480,00 TST  70/30   esperando el depósito, la del camino del jurado
```

Cada fila se puede abrir en su página: `pagar.html?id=<n>` si espera el depósito, `recibo.html?id=<n>` si ya se pagó, y contrastar contra el contrato. Las entregas de prueba también se abren así, por número, aunque no estén en la lista. Lo que se construyó dentro de la ventana del 14 al 29 de diciembre está en [Full Orbit (14–29 Dec 2026)](#full-orbit-1429-dec-2026), y lo de antes está declarado en [Prior work](#trabajo-previo-declarado-regla-de-full-orbit).

**Jurados — Stellar Hacks: Full Orbit (cierra el 1/1/2027 a las 14:00 ART):** abran https://rfacuuu.github.io/trato/app/proyectos/ y usen la cuenta demo en la pantalla de entrada. Hay tres tratos ya armados en Stellar testnet: uno esperando el depósito, uno depositado y uno ya cerrado y cobrado. Todo se lee en vivo del contrato `CDVMCCOV…LR44E`, sin wallet y sin instalar nada. Lo que se construyó dentro de la ventana del 14 al 29 de diciembre está en [Full Orbit (14–29 Dec 2026)](#full-orbit-1429-dec-2026).

**Acceso del jurado de Ship It Argentina (20/12):** https://rfacuuu.github.io/trato/app/proyectos/ — abre el 20/12 a las 10:00 (hora de Argentina) en el selector de cuenta de la pantalla de entrada. Adentro hay tres tratos ya armados en Stellar testnet: uno esperando el depósito, uno depositado y uno ya cerrado y cobrado.

### Modo demo: las entregas de prueba no se ven en la lista

La cadena tiene 56 entregas y 37 son pruebas técnicas: auditorías, links de pago, caídas del SDK, wallets de prueba y copias del mismo trámite. El contrato no tiene un campo para marcarlas y no se puede borrar nada de lo que ya está escrito, así que la app las deja afuera de la vista por defecto. La lista está escrita a mano, entrega por entrega y con su motivo, en [`web/src/lib/entregas-de-prueba.ts`](web/src/lib/entregas-de-prueba.ts).

- **No es un filtro por nombre**: es una lista cerrada. Cualquier entrega que no esté ahí se sigue viendo igual, incluidas las de gente real. La #56, "Prueba auditoria", es la primera que sale de la lista del demo.
- **No esconde nada**: en Proyectos, "Ver también las de prueba" las devuelve a la lista y al conteo de "Cobrar todo"; el carrusel de Inicio y el historial de trabajos usan el mismo criterio. Cualquier entrega se abre igual por número ("Abrir entrega") o en el explorador. El panel del dueño (`panel.html`) sigue mostrando todo, con las de prueba marcadas: es la vista de auditoría.
- **Cómo se mantiene**: una prueba nueva se agrega con su id y su motivo en ese archivo y se vuelve a publicar la app. No hay nada que tocar en el contrato.
- **En las capturas de arriba se ve así**: la lista de Proyectos arranca en la #55 y la #56 solo aparece en el panel del dueño, que muestra todo.

# Trato

**El cliente paga en TST a un contrato antes de que arranque el trabajo. Cada colaborador cobra su parte del contrato, y nadie tiene que perseguir a quien juntó la plata. Hasta el primer cobro, el dueño puede devolverle la plata al cliente.**

[![CI](https://github.com/rfacuuu/trato/actions/workflows/ci.yml/badge.svg)](https://github.com/rfacuuu/trato/actions/workflows/ci.yml)
![Stellar testnet + mainnet](https://img.shields.io/badge/Stellar-testnet_%2B_mainnet-7d00ff?logo=stellar&logoColor=white)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)

[Probar la demo](https://rfacuuu.github.io/trato/app/proyectos/) · [Video de 46 segundos](https://rfacuuu.github.io/trato/trato-demo-voz.mp4) · [Contrato en vivo](https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E) · [La Bóveda](docs/BOVEDA.md) · [Estado del build](STATUS.md)

![La app en el teléfono, en la vista de demo: las entregas de prueba no aparecen en la lista](docs/screenshot.png)

| | |
| --- | --- |
| <img src="docs/screenshot-inicio.png" width="400" alt="Inicio de la app: saldo de la cuenta demo, enviar, recibir y los proyectos en curso"> | <img src="docs/screenshot-detalle.png" width="400" alt="La entrega #52, depositada, con el reparto 50/30/20 y quién ya cobró"> |
| **Inicio**, escritorio: el saldo de la cuenta demo y los proyectos en curso, sin ninguna entrega de prueba. | **Una entrega depositada** (#52): precio, reparto, cuánto se cobró y quién falta. |
| <img src="docs/screenshot-panel.png" width="400" alt="Panel del dueño: lo cobrado, lo que falta y quién no cobró todavía, leído de la cadena"> | <img src="docs/screenshot-recibo.png" width="400" alt="Recibo de la entrega #54 con pagador, monto, fecha, hash completo y QR"> |
| **El panel del dueño**: todo lo que hay en el contrato, incluidas las pruebas (#56 arriba), porque es la vista de auditoría. | **Un recibo** (#54): pagador, monto, fecha, hash completo y QR, leído de la cadena. |

## Trabajo previo, declarado (regla de Full Orbit)

Full Orbit puntúa solo lo que se construyó durante la hackathon, del 14 de diciembre de 2026 al cierre del 1 de enero de 2027, y la organización pide declarar acá cualquier trabajo anterior. Esta es esa declaración.

- **Nada en este repo es anterior al 14 de diciembre de 2026.** El repositorio se creó el 16 de diciembre de 2026 a las 20:51 UTC y el primer commit es del mismo día a las 20:53 UTC (`Add common files and directories to .gitignore`). Cada contrato, página, test y documento se escribió entre el 16 de diciembre de 2026 y el 1 de enero de 2027, dentro de la ventana.
- No hay una base de código anterior detrás: ni un fork, ni un proyecto importado, ni un prototipo privado que se haya traído. La idea de una entrega repartida en partes que cada uno cobra del contrato arranca acá, en este repo.
- Los otros hackathones de la misma ventana son este mismo repo continuado, no un proyecto previo aparte. El tag `v1.0.0` del 20 de diciembre es la foto que evaluó Build Your Bridge; todo lo que vino después se suma.

## Para dónde va

Trato no es una herramienta para gente que ya sabe de cripto. El punto es llevar la blockchain a un público general: un estudio chico o un freelancer tiene que poder cobrar en dólares y repartir el trabajo sin tener que aprender qué es una wallet, una comisión de red o un explorador de bloques. La cadena tiene que estar, pero abajo: la ves cuando querés verla, no en la puerta de entrada.

El paso siguiente es Android. No un tablero con veinte widgets: una app que se sienta un producto terminado, con pocas cosas bien hechas, que alguien pueda abrir, cobrar y cerrar sin un manual. Ese es el filtro para cualquier cosa nueva: si suma a esa sensación de producto terminado, entra; si es una pantalla más para mostrar que el sistema puede hacer algo, no.

## Qué es

Un estudio o un freelancer publica una entrega con un precio y un reparto entre la gente que hizo el trabajo. El cliente paga en TST a un contrato Soroban antes de que arranque el trabajo. La plata no se libera con una confirmación de entrega: cada colaborador cobra su parte del contrato cuando quiere, sin pasar por quien juntó la plata, y el dueño cierra la entrega cuando se cobró el 100%. Hasta el primer cobro, el dueño puede devolverle la plata al cliente. Todo el historial queda público en la cadena.

Es para estudios chicos y freelancers que cobran en dólares y reparten el trabajo entre dos o tres personas. El cliente se va con un recibo que puede verificar, los colaboradores cobran sin tener que confiar en quien juntó la plata, y la entrega deja un registro público de que se pagó: lo que debería ser una factura.

El cliente no necesita una wallet con fondos: firma un solo `pay` y el contrato hace el resto.

## Por qué esto no es otro escrow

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

## Cómo funciona

| Estado | Cómo se llega | Qué significa |
| --- | --- | --- |
| `Created` | `create_delivery` | El precio, el reparto y el hash de los términos quedan fijos. Todavía no pagó nadie. |
| `Paid` | `pay` | El TST del cliente está en el contrato. Los colaboradores ya pueden cobrar. |
| `Closed` | `close` | Se cobraron los 10.000 puntos básicos y cobraron todos. |
| `Refunded` | `refund` | El dueño devolvió la plata antes de que nadie cobrara. |

El camino feliz: el dueño crea la entrega, el cliente paga, cada colaborador cobra su parte y el dueño la cierra. Cada paso es una transacción firmada, así que cliente, dueño y colaboradores tienen prueba de lo que pasó sin preguntarle a nadie.

```mermaid
sequenceDiagram
    participant D as Dueño
    participant C as Cliente
    participant T as Contrato
    participant S as Colaborador
    D->>T: create_delivery(price, splits, hash)
    C->>T: pay(id)
    Note over T: El TST queda retenido
    S->>T: claim(id)
    T-->>S: su parte, en puntos básicos
    D->>T: close(id) con el 100% cobrado
    opt Antes del primer cobro
        D->>T: refund(id)
        T-->>C: el TST vuelve
    end
```

## Full Orbit (14–29 Dec 2026)

Stellar Hacks: Full Orbit puntúa solo el trabajo hecho durante la hackathon, del 14 de diciembre de 2026 al 1 de enero de 2027, así que esta es esa lista. El repo se creó el 16 de diciembre y todo lo de abajo entró dentro de la ventana.

- **El contrato**, `contracts/trato/src/lib.rs`: precio fijo al crear, reparto en puntos básicos que tienen que sumar 10.000, cobros pull por colaborador, `refund` solo antes del primer cobro, `close` solo al 100% cobrado.
- **Dos despliegues en testnet** y dos entregas corridas de punta a punta en la cadena, con cada hash de transacción en [docs/demo-testnet.md](docs/demo-testnet.md).
- **Un despliegue en mainnet** del mismo código, con las cinco funciones llamadas desde una página del navegador, en [docs/mainnet-deploy.md](docs/mainnet-deploy.md).
- **La app**: un export estático de Next.js que lee el contrato por Soroban RPC y firma a través de un Worker de Cloudflare, así el navegador nunca tiene una clave.
- **Pantallas dibujadas por un modelo**: el trato se describe en palabras y OpenUI arma la pantalla con once componentes nuestros.
- **La integración con el agente OpenClaw** (`openclaw/`): una skill, un servidor MCP con seis herramientas y una consola para aprobar una entrega, probada contra el contrato de testnet.
- **Un gateway con API y webhooks** para estudios ([docs/API.md](docs/API.md)), y el contrato del reto express del 17/12, `contracts/vault`.
- **Un comando para verlo andar**: `./run.sh` corre los tests del contrato y sirve la misma app estática en localhost, ver [Cómo correrlo](#cómo-correrlo).

### Dónde corre hoy

| Qué | Dónde |
| --- | --- |
| La demo que usan los jueces | <https://rfacuuu.github.io/trato/app/proyectos/> |
| El contrato que lee la app, Stellar testnet | `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` |
| El token con el que liquida la demo, testnet (TST) | `CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI` |
| El mismo código en Stellar mainnet | `CDRLNAL3LHJJ5T7ZGIVZBODQ5GCDDCZP6RGHEZAGKAFNKLE5INLGX6B5` (token de demo, sin valor) |
| Primer despliegue en testnet, la corrida de punta a punta (histórico, no es el que corre hoy) | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` |

### Un pago real desde una wallet fuera de la app (28/12)

El camino del jurado no es una demo armada. El dueño del proyecto abrió la página pública de pago en su propio navegador, conectó su wallet Varial (una cuenta que la app nunca tiene), agregó el token de prueba, cobró una parte y después pagó una entrega. Cada paso está en testnet y firmado por esa wallet, no por la app.

| Paso | Qué prueba | Transacción |
| --- | --- | --- |
| Agregar la línea de confianza del TST | la wallet crea la línea de confianza sola; la página no la firma por ellos | [`0ef619ef…701e`](https://stellar.expert/explorer/testnet/tx/0ef619ef51448619c55cd9f9ab429c580172864a919dfca6d30f14d488ab701e) |
| Cobrar la parte de la entrega #45, 1,40 TST | el contrato mueve la parte del colaborador a una wallet que la app nunca tiene | [`5e23acf8…2c56`](https://stellar.expert/explorer/testnet/tx/5e23acf80081dbfb609a7e6a72b64c8ed6313055d5c8f002aad767cdaac72c56) |
| Pagar la entrega #41, 1,00 TST | el pagador firma desde su propia wallet y el recibo lo muestra como pagador | [`4247edda…ac1b`](https://stellar.expert/explorer/testnet/tx/4247edda556ae397995006b5f44f6005f3ed06b99d50934d984d561d6666ac1b) |

Wallet usada para la corrida: `GCH6YFFLGGTYR2F6VE5NT3EYTKWYWNOAC2ALD5FKV6RDJUXQNF24T35J`. Después del cobro y del pago le quedan 0,40 TST: 1,40 cobrados menos 1,00 pagados.

Algo que aprendimos por las malas: ni Varial ni Albedo firman una operación `ChangeTrust` desde una página. Así que la página de cobro nunca lo intenta. Lee la línea de confianza de la cuenta y, cuando falta el token, muestra el código `TST` y el emisor completo `GACQ25OO2FN2OTLSAP3LYTRO45KLENFEE4OHTYOM35RTKPG6L2YLLZ5O` para que la persona lo agregue una vez en su wallet; después de eso la página firma solo el cobro, que las dos wallets aceptan.

### Una segunda persona, fuera del proyecto (28/12)

La corrida de arriba es el dueño con su propia wallet. Esta es alguien sin ningún vínculo con el proyecto: una cuenta nueva de Stellar, fondeada desde el faucet de testnet, que agregó el token desde su propia wallet, recibió una parte a través del contrato, la cobró y después pagó una entrega con lo que acababa de cobrar.

| Paso | Qué prueba | Transacción |
| --- | --- | --- |
| Fondear la cuenta nueva desde el faucet | una cuenta nueva, sin relación con el proyecto | [`c947bada…0ada`](https://stellar.expert/explorer/testnet/tx/c947badaea5a5d490e9bce4965ee18eb9fcb4c90c8564f823ea0805c913a0ada) |
| Agregar la línea de confianza del TST desde esa wallet | la persona agrega el token en su propia wallet; la página no la firma | [`bd5a34c0…4982`](https://stellar.expert/explorer/testnet/tx/bd5a34c032de88dae1b57ae2e7832153f0e69d45c27ac98bc17e131890174982) |
| Crear la entrega #55, 60,00 TST, 100% a esa dirección | el contrato acepta una dirección que el proyecto no controla | [`246f14dc…6b34`](https://stellar.expert/explorer/testnet/tx/246f14dc5986cc315e2a5a5880fdb52a94fdbcfdb885b07ea9d7af599d646b34) |
| Pagar la #55 al contrato | la entrega queda fondeada antes de que nadie cobre | [`4b9f3883…3964`](https://stellar.expert/explorer/testnet/tx/4b9f388330098c97fb2d73cbd9c0901c4d9a8c4d3d428689e0babdad11b03964) |
| Cobrar la #55, 60,00 TST desde esa wallet | la parte cae en la cuenta externa, firmada por ella | [`3d444c75…c8ed`](https://stellar.expert/explorer/testnet/tx/3d444c75aade4cd225150e9ce649c0d71a8932793139c8c119a048a4dea2c8ed) |
| Pagar la entrega #46, 1,00 TST desde la misma wallet | la misma persona paga con lo que acaba de cobrar | [`eea85a93…0990`](https://stellar.expert/explorer/testnet/tx/eea85a933b8d812a9339436f5fa822081596825bc907f088539c29db87530990) |

Cuenta: `GDSXRP7I3MOSSQIP6A74HH67OAHCKPPWJX5OHV4CNFO4HQXWEVQU6NA2`. Termina con 59,00 TST: 60,00 cobrados menos 1,00 pagados. La entrega la fondeó la cuenta demo del proyecto, la misma con la que firma la app del jurado; la wallet externa firmó solo el cobro y el pago.

## Qué se entrega el 20/12

Para Ship It Argentina (BAF × Stellar):

- La demo con wallet: crear una entrega, pagar en TST y que cada colaborador cobre su parte en testnet, firmando desde el navegador.
- La pantalla de la entrega leída en vivo del contrato, sin backend.
- El video de 90 segundos con el reparto completo.
- Fuera de alcance: una auditoría. **La app y la demo del jurado corren en Stellar testnet con un token de prueba que no tiene valor.** El mismo código también está desplegado en mainnet, con las cinco funciones llamadas desde una página del navegador, solo como prueba técnica de que corren contra la red pública: un token de demo sin valor, sin auditar, y no es un producto para plata real. Las dos cosas están documentadas en [docs/mainnet-deploy.md](docs/mainnet-deploy.md).

Hoy hay dos caminos: la app (`/app/`) firma de verdad en testnet con las cuentas demo, que firma el gateway; y `contract.html` lee la cadena y conecta la wallet (Freighter, xBull, Albedo) para mostrar dirección y saldo y preparar la llamada exacta, sin firmar. La pantalla de la Bóveda sí firma su `claim`.

## Probalo

- **Demo:** https://rfacuuu.github.io/trato/ — podés recorrerla sin wallet.
- **La app:** https://rfacuuu.github.io/trato/app/proyectos/ — entrás, creás una entrega, pagás y cobrás; cada paso es una transacción firmada en testnet.
- **La reputación de una cuenta, sin entrar:** https://rfacuuu.github.io/trato/app/reputacion/?cuenta=GB26UMBVJSR36WFIJJKAT7W2RRLUM75KAUF7ZKOROJFMYGAJGC6WDGHI
- **Video (46 s, con voz):** https://rfacuuu.github.io/trato/trato-demo-voz.mp4
- **Contrato en vivo en testnet:** [`CDVMCCOV…LR44E`](https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E). La entrega #1 corrió de punta a punta: create → pay → dos cobros → close (las transacciones están abajo).
- **La Bóveda**, el reto express del 17/12: [docs/BOVEDA.md](docs/BOVEDA.md)
- **Cobrá tu parte con tu propia wallet:** `https://rfacuuu.github.io/trato/cobrar.html?id=<delivery>` — la página lee la entrega, muestra tu porcentaje y el estado del depósito, y firma solo el cobro con Varial, xBull o Albedo. Si tu cuenta todavía no tiene el token de prueba, te dice cómo agregarlo una vez antes de firmar nada.
- **Un link de pago público y su recibo:** `https://rfacuuu.github.io/trato/pagar.html?id=<delivery>` — el cliente lo abre sin cuenta, paga la entrega y cae en `recibo.html?id=<delivery>`, un recibo con el hash de la transacción, el pagador, el reparto, el hash de los términos y el contrato, todo leído de la cadena. Mismo patrón que `contract.html` y `mainnet.html`: una página estática, sin backend propio.

## El contrato

Cada función vive en `contracts/trato/src/lib.rs`.

| Función | Quién firma | Qué hace |
| --- | --- | --- |
| `__constructor(token)` | el que despliega | Guarda el token SEP-41 que usan todas las entregas de este despliegue. |
| `create_delivery(owner, price, splits, metadata_hash) -> u64` | el dueño | Crea una entrega y devuelve su id. `splits` tiene que sumar 10.000 puntos básicos. |
| `set_splits(id, splits)` | el dueño | Reemplaza el reparto mientras nadie haya pagado. |
| `pay(id, payer)` | el cliente | Mueve `price` del cliente al contrato con un `transfer` SEP-41. |
| `claim(id, collaborator) -> i128` | el colaborador | Le paga su parte al colaborador y devuelve el monto. |
| `refund(id)` | el dueño | Devuelve la plata al cliente mientras no se le haya pagado a nadie. |
| `close(id)` | el dueño | Cierra la entrega cuando se cobraron los 10.000 puntos básicos. |
| `get_delivery(id) -> Delivery` | cualquiera | El estado completo de una entrega. |
| `list_by(owner) -> Vec<u64>` | cualquiera | Los ids de las entregas de un dueño, de la más vieja a la más nueva. |

Un `Delivery` guarda el dueño, el precio, el reparto, el hash de los términos, el estado, el cliente, los puntos básicos cobrados, cuántos colaboradores cobraron, cuánto se pagó y las tres fechas.

## Contratos desplegados (testnet)

| Contrato | Dirección | Estado |
| --- | --- | --- |
| Trato | `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` | **En vivo.** Es el que lee y usa la demo. Token TST de prueba. |
| Trato, despliegue 1 (histórico, reemplazado por `CDVMCCOV…LR44E`) | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` | Histórico: la corrida de punta a punta con USDC de prueba. |
| USDC de demo (SAC) | `CABWITPA3NBVCW3W4DRM3FS2F5FC44RX6VOHDVSYIOUYD6PSBDHSODPO` | Histórico, del despliegue 1. |
| Activo | `USDC:GBQA64BSBG6BJPKKZ7LLDS6264ZGNRZQ2R2AFBTILPV5TQ5JQ5S7AOCQ` | Histórico, del despliegue 1. |

Transacciones del despliegue 1:

| Paso | Transacción |
| --- | --- |
| Deploy | [`6f7a359c…99432`](https://stellar.expert/explorer/testnet/tx/6f7a359c1785ec962824054afab75ff29c9f8053fdfc864dc1145763c2d99432) |
| `create_delivery` | [`5ee6fc86…885854`](https://stellar.expert/explorer/testnet/tx/5ee6fc8609401e762ed00fa5934877408985ee3df2b80a72932bafc64b885854) |
| `pay` | [`f9eee30e…63e56a`](https://stellar.expert/explorer/testnet/tx/f9eee30e44db0c6cc096abcee5264d91cf0912b8393907ba3a60126b7c63e56a) |
| `claim` (60%) | [`cc2fad79…67e744c`](https://stellar.expert/explorer/testnet/tx/cc2fad799edc76971039e2a9dd54ebceb6cbdb82429b24cd5eca0586c67e744c) |
| `claim` (40%) | [`49de4239…aadec47`](https://stellar.expert/explorer/testnet/tx/49de42397c7b9f13f456714ed02a07e910f55a42ebefcf761ad450d44aadec47) |
| `close` | [`738b4516…047a4db`](https://stellar.expert/explorer/testnet/tx/738b4516a21e0d3bbf5e2e3be7e9a7043f835b8d3fd7713108e21f263047a4db) |

El token de esa primera demo era un USDC de prueba. El despliegue que corre hoy usa TST, emitido por el proyecto para testnet. Cualquier token SEP-41 sirve: la dirección es un argumento del constructor.

## Despliegue en mainnet

El mismo código del contrato también está desplegado en Stellar mainnet, y las cinco funciones que usa la app se llamaron desde una página del navegador contra él. Es una prueba técnica con un token de demo que no tiene valor: la app y la demo del jurado se quedan en testnet, y no hay auditoría.

| Pieza | Dirección |
| --- | --- |
| Contrato Trato | [`CDRLNAL3…X6B5`](https://stellar.expert/explorer/public/contract/CDRLNAL3LHJJ5T7ZGIVZBODQ5GCDDCZP6RGHEZAGKAFNKLE5INLGX6B5) |
| Emisor de TRATO | [`GDZNWVMK…VGN2`](https://stellar.expert/explorer/public/account/GDZNWVMKPGWRSVYEF4K4PI3CFHXJAMSB6U4I5GFLVOSW4ALWO3YKVGN2) |
| Contrato del token TRATO (SAC) | [`CBHWWV5I…VRQN`](https://stellar.expert/explorer/public/contract/CBHWWV5IZEKC6XPPRXQRGJZW6B3FCM423DHYUWEI3VD35GZX27VQVRQN) |

- El token lo emite el proyecto mismo: el activo TRATO, envuelto como el Stellar Asset Contract de arriba, 7 decimales. No es XLM, no es USDC y no tiene mercado.
- Las cuentas se fondearon en XLM, que pagó crearlas y las comisiones de red. El escrow nunca tuvo XLM: cada depósito, cobro y devolución en mainnet movió TRATO.
- Lo que corrió, con los montos exactos, todo desde la cuenta del proyecto el 20/12 entre las 16:31 y las 16:45 UTC: cinco entregas de 1,00 TRATO cada una, 2,60 TRATO cobrados, 2,00 TRATO devueltos. Hoy el contrato tiene 0,00 TRATO.
- Una de esas llamadas, para quien quiera comprobarla: [`3bcf4852…8418`](https://stellar.expert/explorer/public/tx/3bcf48526258c01e7bf56461b71e1b991dd4f1ddce1d5de04f1ff4a1da908418), `create_delivery` por 1,00 TRATO con el reparto 60/40.
- La página que conecta una wallet y llama a las cinco funciones: <https://rfacuuu.github.io/trato/mainnet.html>
- Cada función, con el componente del frontend y su transacción: [docs/mainnet-deploy.md](docs/mainnet-deploy.md).
- El contrato de la Bóveda es solo de testnet: no es parte del despliegue en mainnet.

## Cómo correrlo

### Un solo comando

```bash
./run.sh
```

Corre `cargo test --workspace` y después sirve la misma app estática que está en GitHub Pages en <http://localhost:8080/trato/app/proyectos/>, leyendo Stellar testnet por RPC. Sin wallet, sin claves, sin cuentas. `./run.sh test` corre solo los tests de Rust; `./run.sh build` compila el wasm del contrato. Necesita Rust y Python 3; Stellar CLI 30 o más nuevo solo para `build` y para desplegar tu propia copia.

### Los pasos a mano

Requisitos: Rust estable con el target `wasm32v1-none`, y Stellar CLI 30 o más nuevo.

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

La demo corre en Stellar testnet, y el contrato principal también está desplegado en mainnet (ver [Despliegue en mainnet](#despliegue-en-mainnet)). Estas son las piezas del ecosistema en uso hoy, con las direcciones reales.

| Herramienta | Dónde vive | Para qué la usamos |
| --- | --- | --- |
| **Soroban** (contrato inteligente) | `contracts/trato`, Rust con `soroban-sdk` 30 | Todo el trato: precio, reparto en puntos básicos, depósito del cliente, el cobro de cada colaborador, cierre y devolución. |
| **Stellar Asset Contract (SAC)** | el token `TST` de la demo | El contrato no tiene saldos propios: llama a `transfer` SEP-41 sobre el SAC del activo. Cambiar de moneda es cambiar la dirección que recibe el constructor. |
| **Soroban RPC** | `https://soroban-testnet.stellar.org` | Leer `get_delivery` y `list_by`, simular, preparar y enviar cada transacción, y armar el historial con `getEvents`. Lo usan el navegador y el worker. |
| **Stellar SDK para JavaScript** (`@stellar/stellar-sdk` 14.6.1) | `web/` y `worker/` | `Contract`, `TransactionBuilder`, `simulateTransaction`, `prepareTransaction`, `sendTransaction` y `Keypair`. |
| **Horizon** | `https://horizon-testnet.stellar.org` | Solo cuentas clásicas: leer el saldo de una dirección y enviar las operaciones que crean y emiten el activo de prueba. |
| **Wallets: Freighter, xBull y Albedo** | `docs/contract.html` | Conectar la wallet, mostrar dirección y saldo, y firmar de verdad desde el navegador: Freighter con `signTransaction`, xBull con `signXDR`, Albedo con el intent `tx`. |
| **Stellar CLI 30 o más nuevo** | build y deploy | `stellar contract build`, `deploy` e `invoke`, y `stellar keys generate --fund` para identidades de testnet. |
| **Friendbot** | cuentas de prueba | Fondea cada cuenta de testnet descartable. |
| **Stellar Expert** | links del README y de la app | Verificación pública: cualquiera puede abrir el contrato o una transacción y comprobar que pasó. |
| **GitHub Actions** | `.github/workflows/ci.yml` | `cargo test --workspace` (30 tests del contrato de tratos y 6 de la bóveda) en cada push y en cada pull request. |

### Direcciones reales (testnet)

| Qué | Dirección |
| --- | --- |
| Contrato de Trato, en vivo (el que usa la demo) | `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E` |
| Trato, primer despliegue (histórico, la corrida completa con USDC de prueba; hoy el contrato es `CDVMCCOV…LR44E`) | `CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV` |
| Token de la demo, TST (el SAC del activo) | `CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI` |
| USDC de prueba, SAC (histórico) | `CABWITPA3NBVCW3W4DRM3FS2F5FC44RX6VOHDVSYIOUYD6PSBDHSODPO` |
| USDC de prueba, activo | `USDC:GBQA64BSBG6BJPKKZ7LLDS6264ZGNRZQ2R2AFBTILPV5TQ5JQ5S7AOCQ` |
| La Bóveda (reto express del 17/12) | `CCU5XT5NMF4DVZNEXTN4SH37EHOMGOFHXOGOGDH4OKCM7W7CWV5EOWHC` |
| RPC | `https://soroban-testnet.stellar.org` |

La app de la demo firma con las cuentas de prueba desde el worker, así que un jurado entra sin wallet. La wallet real se usa en `contract.html`, que lee la cadena y firma el `claim` de la Bóveda.

### Lo que no usamos, y por qué

Los anchors y SEP-24/SEP-31 (entrada y salida a fiat) y el Stellar Disbursement Platform quedan fuera de alcance. La demo corre en testnet con un token de prueba; el contrato principal también está desplegado en mainnet, descrito en [Despliegue en mainnet](#despliegue-en-mainnet), y lo que le falta ahí es la auditoría: es prueba técnica con un token de demo, no un producto para plata real.

## Decisiones de diseño

- **El token es fijo por despliegue.** `create_delivery` no recibe un token: se setea una vez en el constructor y todas las entregas de ese despliegue liquidan en el mismo activo. La llamada queda corta y la contabilidad del contrato queda simple.
- **El reparto son puntos básicos que suman 10.000.** Enteros, sin punto flotante cerca de la plata, y como la suma se controla, una entrega que no se puede pagar entera no se puede crear.
- **Los cobros son pull.** El contrato nunca recorre colaboradores para empujarles plata: cada uno cobra su parte, así una entrega con un colaborador que no aparece igual cierra para el resto.
- **El último se lleva el redondeo.** La división entera puede dejar un stroop suelto; el último cobro transfiere el saldo que quede, así una entrega cerrada no guarda nada.
- **`refund` solo antes del primer cobro.** Una vez que un colaborador cobró, el dueño no puede sacar la plata: una devolución parcial necesitaría otra función y otra contabilidad.
- **El brief es un hash de 32 bytes.** El contrato guarda un hash, no un documento, así los términos pueden vivir en cualquier lado (un PDF, un commit, una página de Notion) y cualquiera puede comprobar que el hash coincide.

## Estado y límites

- La app y la demo del jurado corren en testnet, con un token de prueba y sin plata real. El despliegue en mainnet corrió las mismas cinco funciones en Stellar mainnet de verdad, con un token emitido por el proyecto y sin mercado: red real, transacciones reales, token sin valor. Sin auditar.
- 36 tests: 30 del contrato de tratos, incluidos todos los caminos de error y los bordes, y 6 de la bóveda (`cargo test`), y CI en cada push a `main`.
- La app lee la cadena y arma las llamadas; firmar desde la app hoy pasa por las cuentas demo a través del worker.
- El tope de diez colaboradores es de la app, no del contrato: `create_delivery` acepta cualquier cantidad de partes que sumen 10.000 puntos básicos, y el gateway con el que firma la app rechaza más de diez antes de armar la transacción.
- Hay dos versiones corriendo. El contrato de mainnet es el que coincide con el código de este repo, incluido `expires_at` como quinto argumento de `create_delivery`. El contrato de testnet que usan la app y la demo es un despliegue anterior, sin ese quinto argumento.
- No hay plazo de silencio: si el cliente deja de responder, el colaborador no cobra solo. La plata queda en el contrato hasta que alguien firme un cobro o el dueño devuelva.
- No hay tramos dentro de una entrega. Una entrega es un monto con un reparto; un proyecto por etapas son varias entregas, cada una con su pago.
- No hay estado de disputa ni árbitro. La única protección es que el dueño puede devolver el pago completo hasta el primer cobro; después de eso, cada colaborador cobra lo suyo y el dueño cierra.
- `STATUS.md` tiene el detalle de lo que está hecho y lo que falta, incluida la integración con OpenClaw.

## La app: describís el trato y la pantalla se dibuja sola

En **https://rfacuuu.github.io/trato/app/** el trato no se completa en un formulario: lo contás en palabras y el modelo contesta con la pantalla. Precio, reparto con la barra de cada persona, términos, y el bloque con la llamada exacta al contrato (`create_delivery` con stroops y puntos básicos ya convertidos).

Está hecha con **OpenUI**: el modelo no escribe párrafos, escribe OpenUI Lang, y una biblioteca de once componentes nuestros (`Sheet`, `Money`, `Split`, `Share`, `Facts`, `Row`, `Steps`, `Call`, `Note`, `Actions`, `Button`) la dibuja a medida que llega.

- **Las pantallas se generan en vivo.** Escribís el trato, la app le pide la pantalla a OpenUI Gateway y el renderer la arma mientras el modelo todavía está escribiendo.
- **El modelo no inventa datos de la entrega.** La app lee `get_delivery(1)` del contrato en el navegador por Soroban RPC y le pasa ese JSON al modelo, que solo puede usar esos valores.
- **La clave no está en la página.** Entre la app y Gateway hay un Worker de Cloudflare (`worker/`, desplegado en https://trato-gateway.facundoromero.workers.dev) que guarda la clave como secreto, solo acepta pedidos desde `rfacuuu.github.io`, y limita tamaño, modelo y frecuencia.
- **También anda sin el proxy:** si la página se compila sin `NEXT_PUBLIC_GATEWAY_PROXY`, el botón *modelo* acepta tu propia clave, que queda en ese navegador, y como último recurso cae en las pantallas ya escritas de `web/src/lib/screens.json`, así la demo nunca queda en blanco.

```bash
cd web
npm install
NEXT_PUBLIC_BASE_PATH= npm run dev # http://localhost:3000
sh scripts/build.sh # export estático en web/out, con base /trato/app y su version.json
rm -rf ../docs/app && cp -r out ../docs/app # lo que sirve GitHub Pages
```

`/preview` muestra la biblioteca de componentes renderizada desde OpenUI Lang escrito a mano, sin modelo en el medio.

## API y webhooks para estudios

El gateway expone la misma firma que usa la app, así que un estudio puede crear entregas desde su propio
sistema y recibir una notificación cuando el cliente deposita, cuando un colaborador cobra y cuando el trato se cierra.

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

Cada notificación lleva `X-Trato-Signature: sha256=<hmac del cuerpo>` para que el estudio pueda comprobar
que vino de acá. La referencia completa (cuerpos, errores, límites y firma) está en
[`docs/API.md`](docs/API.md), y el resumen para agentes en [`docs/llms.txt`](docs/llms.txt) y
[`AGENTS.md`](AGENTS.md).

## En la app

- **Precios en pesos.** Cada monto en TST muestra al lado su equivalente en pesos, con la cotización del
  blue que el worker cachea diez minutos (`GET /rates`). Si el proveedor no contesta, la app dice que la
  referencia está vieja en vez de inventar un número.
- **Reputación portable.** El historial de una cuenta (entregas cerradas, depósitos, clientes distintos,
  total pagado) se lee de la cadena y se comparte con un link: `/app/reputacion/?cuenta=G…`. No hay un
  índice nuestro en el medio.
- **Cobros en tanda.** Si varias entregas depositadas tienen una parte sin cobrar, "Cobrar todo" las firma
  en orden. Es una firma por entrega porque el contrato le paga a una cuenta por vez; la secuencia saltea
  lo que ya estaba cobrado y se frena si la red no confirma.
- **Idempotencia.** La app manda una `Idempotency-Key` por intención y el worker guarda el hash que ya
  salió: un reintento devuelve la misma transacción en vez de firmar otra. Antes de firmar revisa el
  estado real de la entrega, así un segundo depósito o un segundo cobro se explican en lenguaje simple en
  vez de fallar en el contrato.
- **Onboarding por rol.** Al entrar, la app pregunta si sos el cliente o parte del equipo: eso cambia el
  vocabulario y el orden de Proyectos. No cambia permisos. El detalle técnico (contrato, hash) queda bajo
  "Opciones técnicas".

## Lo que todavía le falta al verificador de evidencia

El verificador (recalcular el hash de un archivo entregado y compararlo con el que está en la cadena) no
se puede cerrar todavía: el contrato tiene **un** campo de 32 bytes (`metadata_hash`) y la app lo usa para
el nombre de la entrega. Comparar un archivo necesita un segundo campo en el contrato, o resignar el
nombre en la cadena. Queda para después del envío: es un contrato nuevo.

## Stack

- **Contrato:** Rust y Soroban, con Stellar CLI 30+.
- **Web:** Next.js exportado a GitHub Pages; las pantallas se dibujan con OpenUI y once componentes nuestros.
- **Worker:** Cloudflare, guarda la clave del modelo.
- **Agentes:** integración con OpenClaw (skill, servidor MCP de 6 herramientas y consola) en `openclaw/`, rama `feat/openclaw-agent`.

## Licencia

MIT.
