/**
 * Webhooks para estudios: cada cuenta puede anotar hasta cinco URLs y el worker les avisa
 * cuando una entrega se cobra o se cierra.
 *
 * El aviso sale del worker en el momento en que la operación se confirma, no de un cron: son los
 * cobros y los cierres que pasan por Trato. Cada POST lleva `X-Trato-Signature: sha256=<hex>`,
 * un HMAC del cuerpo con la misma clave de sesión del worker, así el estudio puede comprobar que
 * el aviso es nuestro y no de cualquiera que conozca la URL.
 */

const PREFIX = "HOOK:";
const MAXIMO = 5;

export function urlValida(url) {
  if (typeof url !== "string") return false;
  if (url.length < 12 || url.length > 400) return false;
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:") return false;
  const host = parsed.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".local") || /^(127\.|10\.|192\.168\.|0\.)/.test(host)) return false;
  return true;
}

export async function leerWebhooks(env, cuenta) {
  if (!env.DEMO) return [];
  try {
    const crudo = await env.DEMO.get(PREFIX + cuenta);
    const lista = crudo ? JSON.parse(crudo) : [];
    return Array.isArray(lista) ? lista.filter(urlValida) : [];
  } catch {
    return [];
  }
}

export async function guardarWebhooks(env, cuenta, urls) {
  await env.DEMO.put(PREFIX + cuenta, JSON.stringify(urls.slice(0, MAXIMO)));
  return urls.slice(0, MAXIMO);
}

export async function agregarWebhook(env, cuenta, url) {
  const actuales = await leerWebhooks(env, cuenta);
  if (actuales.includes(url)) return actuales;
  if (actuales.length >= MAXIMO) throw new Error(`Máximo ${MAXIMO} webhooks por cuenta.`);
  return guardarWebhooks(env, cuenta, [...actuales, url]);
}

export async function quitarWebhook(env, cuenta, url) {
  const actuales = await leerWebhooks(env, cuenta);
  return guardarWebhooks(env, cuenta, actuales.filter((u) => u !== url));
}

async function firma(env, cuerpo) {
  const secreto = env.TRATO_SESSION_KEY;
  if (!secreto) return null;
  const llave = await crypto.subtle.importKey("raw", new TextEncoder().encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = new Uint8Array(await crypto.subtle.sign("HMAC", llave, new TextEncoder().encode(cuerpo)));
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Manda un evento a los webhooks de las cuentas indicadas. Nunca lanza: un webhook caído no
 * puede tumbar el cobro que lo disparó. Devuelve un resumen para el log.
 */
export async function avisar(env, cuentas, evento, solo = null) {
  const destinatarios = [...new Set(cuentas.filter(Boolean))];
  const resultados = [];
  for (const cuenta of destinatarios) {
    const urls = (await leerWebhooks(env, cuenta)).filter((u) => !solo || u === solo);
    for (const url of urls) {
      const cuerpo = JSON.stringify(evento);
      const hex = await firma(env, cuerpo);
      let estado = 0;
      try {
        const r = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Trato-Event": evento.evento,
            "X-Trato-Delivery": String(evento.entrega),
            ...(hex ? { "X-Trato-Signature": `sha256=${hex}` } : {}),
          },
          body: cuerpo,
          signal: AbortSignal.timeout(8000),
        });
        estado = r.status;
      } catch {
        estado = 0;
      }
      resultados.push({ cuenta, url, estado });
    }
  }
  return resultados;
}
