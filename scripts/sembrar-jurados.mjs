#!/usr/bin/env node
/**
 * Siembra el juego de tres tratos de la cuenta de jurados, en testnet real: uno esperando
 * depósito, uno depositado y uno depositado al 100% listo para cobrar y cerrar.
 *
 * Se corre cuando el acceso ya está abierto (el worker entrega la sesión de jurado a partir
 * del 20/12 a las 10:00). Sin --sembrar solo muestra qué haría.
 *
 *   node scripts/sembrar-jurados.mjs            # en seco: qué va a crear
 *   node scripts/sembrar-jurados.mjs --sembrar  # crea y paga de verdad
 *
 * Ojo: los tratos nuevos son los más recientes, así que son los que la app muestra primero.
 * Sembrá el juego nuevo recién cuando el anterior se gastó.
 */

const PROXY = process.env.TRATO_PROXY ?? "https://trato-gateway.facundoromero.workers.dev";
const ORIGEN = process.env.TRATO_ORIGEN ?? "https://rfacuuu.github.io";
const DEMO = "GCOOYPF6UOJVGCKTPJCGMUGZ7RZEMXI2ZKG7ZUB4NRQFQDWAAXZEH572"; // cuenta de jurados
const MIA = "GB26UMBVJSR36WFIJJKAT7W2RRLUM75KAUF7ZKOROJFMYGAJGC6WDGHI"; // la otra parte del reparto

const SEMBRAR = process.argv.includes("--sembrar");

const JUEGO = [
  { titulo: "Identidad para Coyuyo Café", precio: "180.00", splits: [{ address: DEMO, bps: 6000 }, { address: MIA, bps: 4000 }], pagar: false },
  { titulo: "Landing SaltaDev", precio: "320.00", splits: [{ address: DEMO, bps: 6000 }, { address: MIA, bps: 4000 }], pagar: true },
  { titulo: "Rebranding Bodega Colomé", precio: "480.00", splits: [{ address: DEMO, bps: 10000 }], pagar: true },
];

function cabeceras(token) {
  return {
    "Content-Type": "application/json",
    Origin: ORIGEN,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function pedir(ruta, cuerpo, token) {
  const respuesta = await fetch(`${PROXY}${ruta}`, {
    method: "POST",
    headers: cabeceras(token),
    body: JSON.stringify(cuerpo ?? {}),
  });
  const texto = await respuesta.text();
  let datos = {};
  try { datos = JSON.parse(texto); } catch { datos = { crudo: texto }; }
  if (!respuesta.ok) throw new Error(`${ruta}: ${respuesta.status} ${datos?.error?.message ?? texto.slice(0, 120)}`);
  return datos;
}

async function main() {
  if (!SEMBRAR) {
    console.log("En seco. Con --sembrar crea y paga de verdad. El juego:");
    for (const t of JUEGO) console.log(`  ${t.titulo} · ${t.precio} · ${t.splits.length} en el reparto · ${t.pagar ? "se paga" : "queda esperando depósito"}`);
    return;
  }
  const sesion = await pedir("/demo");
  const token = sesion.token;
  const creadas = [];
  for (const trato of JUEGO) {
    const creada = await pedir("/api/deliveries", { title: trato.titulo, price: trato.precio, splits: trato.splits }, token);
    console.log(`creada #${creada.id} · ${trato.titulo} · ${creada.hash}`);
    creadas.push({ ...trato, id: creada.id, hash: creada.hash });
  }
  for (const trato of creadas.filter((t) => t.pagar)) {
    const esperado = String(Math.round(Number(trato.precio) * 1e7));
    const pagada = await pedir("/delivery/transaction", { action: "pay", id: trato.id, expectedPrice: esperado }, token);
    console.log(`pagada #${trato.id} · ${trato.titulo} · ${pagada.hash}`);
  }
  console.log(`\nJuego sembrado: #${creadas.map((t) => t.id).join(", #")}`);
}

main().catch((error) => {
  console.error(String(error.message ?? error));
  process.exit(1);
});
