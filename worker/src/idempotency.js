/**
 * Idempotencia de las operaciones que firman: pay y claim.
 *
 * La app manda una clave estable por intención (misma entrega, misma acción, misma cuenta). El
 * worker guarda el hash que ya salió con esa clave, así un reintento después de un error de red
 * devuelve la misma transacción en vez de firmar una segunda. Mientras la primera está en vuelo
 * queda un registro "en curso" y el reintento inmediato recibe 409 en vez de duplicar.
 *
 * KV no tiene compare-and-swap, así que esto no es un candado atómico: es una garantía de
 * "una respuesta por clave". El botón de la app además serializa, y el contrato rechaza un
 * segundo cobro o un segundo depósito.
 */

const PREFIX = "IDEM:";
const EN_CURSO = 300;
const LISTA = 86_400;

export function claveValida(clave) {
  return typeof clave === "string" && /^[A-Za-z0-9._:-]{8,80}$/.test(clave);
}

function llave(cuenta, clave) {
  return `${PREFIX}${cuenta}:${clave}`;
}

export async function leerIdempotencia(env, cuenta, clave) {
  if (!env.DEMO || !claveValida(clave)) return null;
  try {
    const crudo = await env.DEMO.get(llave(cuenta, clave));
    return crudo ? JSON.parse(crudo) : null;
  } catch {
    return null;
  }
}

export async function marcarEnCurso(env, cuenta, clave, accion) {
  if (!env.DEMO || !claveValida(clave)) return;
  try {
    await env.DEMO.put(llave(cuenta, clave), JSON.stringify({ estado: "en curso", accion, at: Date.now() }), {
      expirationTtl: EN_CURSO,
    });
  } catch {
    /* sin KV la operación sigue: la idempotencia es una mejora, no un requisito */
  }
}

export async function guardarResultado(env, cuenta, clave, resultado) {
  if (!env.DEMO || !claveValida(clave)) return;
  try {
    await env.DEMO.put(llave(cuenta, clave), JSON.stringify({ estado: "lista", ...resultado, at: Date.now() }), {
      expirationTtl: LISTA,
    });
  } catch {
    /* idem */
  }
}

export async function olvidar(env, cuenta, clave) {
  if (!env.DEMO || !claveValida(clave)) return;
  try {
    await env.DEMO.delete(llave(cuenta, clave));
  } catch {
    /* idem */
  }
}

/** ¿El registro dice que esta clave ya produjo una transacción? */
export function yaResuelta(registro) {
  return Boolean(registro && registro.estado === "lista" && registro.hash);
}

/** ¿Hay otra igual en vuelo hace menos de un minuto? */
export function enCurso(registro) {
  return Boolean(registro && registro.estado === "en curso" && Date.now() - Number(registro.at ?? 0) < 60_000);
}
