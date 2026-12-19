/**
 * La cotización del dólar para mostrar el precio también en pesos.
 *
 * La app es estática y no tiene por qué hablar con terceros: el worker consulta dolarapi.com
 * (blue y oficial), elige el blue cuando existe y guarda el resultado diez minutos en KV. Si el
 * proveedor no contesta, devuelve la última cotización guardada y la marca como vieja en vez de
 * romper la pantalla.
 */

const CLAVE = "RATE:ars";
const TTL_MS = 10 * 60 * 1000;

async function leerCache(env) {
  if (!env.DEMO) return null;
  try {
    const crudo = await env.DEMO.get(CLAVE);
    return crudo ? JSON.parse(crudo) : null;
  } catch {
    return null;
  }
}

async function consultar(casa) {
  const r = await fetch(`https://dolarapi.com/v1/dolares/${casa}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(4500),
  });
  if (!r.ok) throw new Error(`dolarapi ${casa}: ${r.status}`);
  const d = await r.json();
  const venta = Number(d?.venta);
  if (!Number.isFinite(venta) || venta <= 0) throw new Error(`dolarapi ${casa}: sin venta`);
  return { venta, compra: Number(d?.compra) || null, actualizado: d?.fechaActualizacion ?? null };
}

export async function cotizacionArs(env) {
  const cache = await leerCache(env);
  if (cache && Number.isFinite(cache.ars) && Date.now() - Number(cache.at) < TTL_MS) {
    return { ...cache, vieja: false, origen: "cache" };
  }
  try {
    const blue = await consultar("blue");
    const datos = {
      ars: blue.venta,
      compra: blue.compra,
      casa: "blue",
      fuente: "dolarapi.com",
      actualizado: blue.actualizado,
      at: Date.now(),
    };
    if (env.DEMO) await env.DEMO.put(CLAVE, JSON.stringify(datos), { expirationTtl: 3600 }).catch(() => {});
    return { ...datos, vieja: false, origen: "red" };
  } catch (error) {
    if (cache) return { ...cache, vieja: true, origen: "cache-vieja", error: String(error.message ?? error) };
    throw error;
  }
}
