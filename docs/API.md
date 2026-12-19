# API de Trato

Todo pasa por el gateway del demo: `https://trato-gateway.facundoromero.workers.dev`.
Es Stellar **testnet** y tokens de prueba: nada de esto mueve plata real.

## Sesión

```bash
curl -s -X POST https://trato-gateway.facundoromero.workers.dev/login \
  -H 'content-type: application/json' \
  -d '{"usuario":"…","clave":"…"}'
# {"token":"…","cuenta":"mia","nombre":"Mi cuenta"}
```

El token va en `Authorization: Bearer <token>` y dura 7 días. Las credenciales las entrega el
dueño del demo; no hay registro.

## Entregas

```bash
# las últimas 20 entregas de la cuenta, leídas de la cadena
curl -s https://trato-gateway.facundoromero.workers.dev/api/deliveries \
  -H "Authorization: Bearer $TOKEN"

# crear una entrega: la firma el worker con la cuenta de la sesión
curl -s -X POST https://trato-gateway.facundoromero.workers.dev/api/deliveries \
  -H "Authorization: Bearer $TOKEN" -H 'content-type: application/json' \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{"title":"Landing SaltaDev","price":"450,00",
       "splits":[{"address":"G…","bps":6000},{"address":"G…","bps":4000}]}'
# {"id":21,"hash":"…","estado":"SUCCESS"}
```

`price` usa coma o punto decimal, hasta 7 decimales. `bps` suma 10.000. El título entra en 32
bytes. Con `Idempotency-Key`, un reintento devuelve la misma entrega en vez de crear otra.

`GET /api/deliveries` devuelve, por entrega: `id`, `status` (`Created`/`Paid`/`Closed`/`Refunded`),
`price` y `paidOut` en unidades base, `claimedBps`, `claimedCount`, `owner`, `payer`, `splits`,
`metadata` (el nombre), `createdAt`, `paidAt`, `closedAt`.

## Webhooks

```bash
# alta (máximo 5 por cuenta, solo https público)
curl -s -X POST https://trato-gateway.facundoromero.workers.dev/api/webhooks \
  -H "Authorization: Bearer $TOKEN" -H 'content-type: application/json' \
  -d '{"url":"https://estudio.example/trato"}'

# prueba inmediata: manda un evento ping a esa URL
curl -s -X POST …/api/webhooks -H "Authorization: Bearer $TOKEN" -H 'content-type: application/json' \
  -d '{"url":"https://estudio.example/trato","ping":true}'

# baja
curl -s -X POST …/api/webhooks -H "Authorization: Bearer $TOKEN" -H 'content-type: application/json' \
  -d '{"url":"https://estudio.example/trato","quitar":true}'
```

Eventos: `deposito`, `cobro`, `cierre` (y `ping` para probar). Salen cuando la operación se
confirma en el gateway, hacia los webhooks de la cuenta que firmó y los del dueño de la entrega.

```json
{
  "evento": "cobro",
  "entrega": 21,
  "proyecto": "Landing SaltaDev",
  "estado": "Paid",
  "monto": "4500000000",
  "cobrado": "2700000000",
  "quien": "GB26U…",
  "hash": "…",
  "cuando": "2026-12-19T20:00:00.000Z"
}
```

Cada POST lleva `X-Trato-Event` y `X-Trato-Signature: sha256=<hex>`, un HMAC-SHA256 del cuerpo con
la clave del worker. Del lado del estudio:

```js
const firma = crypto.createHmac("sha256", process.env.TRATO_WEBHOOK_SECRET).update(cuerpoCrudo).digest("hex");
if (firma !== encabezado.replace("sha256=", "")) return res.status(401).end();
```

Un webhook que no contesta en 8 segundos se registra y se sigue: nunca frena el cobro.

## Cotización

```bash
curl -s https://trato-gateway.facundoromero.workers.dev/rates
# {"ars":1690,"compra":1640,"casa":"blue","fuente":"dolarapi.com","actualizado":"…","leido":"…","vieja":false}
```

La app la usa para mostrar el precio en pesos. Se cachea 10 minutos y, si el proveedor no
contesta, devuelve la última con `vieja: true`.

## Errores y límites

Los errores son `{"error":{"message":"…"}}` con 400 (pedido mal armado), 401 (sin sesión), 403
(jurado cerrado), 404 (entrega inexistente), 409 (el estado no permite la acción, o ya está en
curso), 429 (demasiados pedidos), 502/503 (red o configuración).

20 pedidos por minuto por IP, 25 firmas por día, 4 KB por cuerpo. El contrato además rechaza un
segundo depósito, un segundo cobro de la misma parte y un cierre con cobros pendientes.
