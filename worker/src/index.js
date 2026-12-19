import testnet from "../../web/src/lib/testnet.json" with { type: "json" };
import { DeliveryError, listDeliveries, readDeliveryView, submitDelivery, waitForTransaction } from "./delivery.js";
import { claveValida, enCurso, guardarResultado, leerIdempotencia, marcarEnCurso, olvidar, yaResuelta } from "./idempotency.js";
import { agregarWebhook, avisar, leerWebhooks, quitarWebhook, urlValida } from "./webhooks.js";
import { cotizacionArs } from "./rates.js";

/**
 * trato-gateway: a thin proxy in front of the models the Trato app uses.
 *
 * The app is a static site on GitHub Pages, so it has no server of its own. Calling a provider
 * straight from the browser would put the API key in the page, where anyone could read it. This
 * Worker keeps both keys in secrets and forwards only what the app needs:
 *
 *   POST /chat/completions        ->  https://api.thesys.dev/v1/chat/completions        (OpenUI Gateway)
 *   POST /nexus/chat/completions  ->  https://api.fireworks.ai/inference/v1/chat/completions  (Fireworks Nexus)
 *   POST /sign                    ->  firma una transacción de Trato con la cuenta de la sesión
 *
 * What it enforces: an Origin allowlist, a JSON body cap, a model allowlist, a max_tokens cap and a
 * small per-IP rate limit. Streaming responses are passed through untouched, so the app still
 * renders the screen as the model writes it.
 */

const PROVIDERS = {
  "/chat/completions": {
    upstream: "https://api.thesys.dev/v1/chat/completions",
    secret: "THESYS_API_KEY",
    models: ["google/gemini-4-hydrogen-free", "google/gemini-3.6-flash-free"],
  },
  "/v1/chat/completions": {
    upstream: "https://api.thesys.dev/v1/chat/completions",
    secret: "THESYS_API_KEY",
    models: ["google/gemini-4-hydrogen-free", "google/gemini-3.6-flash-free"],
  },
  "/nexus/chat/completions": {
    upstream: "https://api.fireworks.ai/inference/v1/chat/completions",
    secret: "FIREWORKS_API_KEY",
    models: ["auto"],
  },
};

const MAX_BODY_BYTES = 64 * 1024;
const MAX_MESSAGES = 12;
const MAX_CONTENT_CHARS = 24000;
const MAX_TOKENS_CAP = 2000;
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;

// ---------- POST /sign: la cuenta firma del lado del servidor ----------
//
// La app es estática y la llave no puede vivir en el navegador. Entonces la app arma y prepara la
// transacción (simulación incluida) y manda el XDR sin firmar; este endpoint lo revisa, lo firma con
// la cuenta de la sesión y devuelve la firma. La app la pega al sobre y la manda a Soroban.
//
// Qué se revisa antes de firmar, porque firmar es lo único que no se puede deshacer:
//   - que sea una transacción común (envelope tipo 2) y que venga sin firmar;
//   - que tenga una sola operación, y que sea invocar el contrato de Trato con create_delivery;
//   - que el dueño de la transacción sea la cuenta que se pidió firmar (se comprueba verificando la
//     firma contra la clave pública que trae la propia transacción).
// La red no se puede confundir: la firma se calcula sobre el network id de testnet, así que una
// transacción de mainnet no valida en ningún lado.

const TRATO_CONTRACT = testnet.contractId;
const STELLAR_TESTNET = "Test SDF Network ; September 2015";
const MAX_XDR_BYTES = 16 * 1024;
const MAX_SIGNED_PER_DAY = 25;

/**
 * Entrar a la app: dos pares usuario/contraseña, uno por cuenta, que viven como secretos del
 * worker. Con las credenciales correctas se emite un token de sesión firmado (HMAC) que dice qué
 * cuenta es; /sign solo firma si el token es válido y la cuenta pedida es la del token. Nada de
 * esto pasa por el navegador: acá se valida todo y las contraseñas nunca salen del servidor.
 */
const CREDENCIALES = {
  mia: { user: "TRATO_USER_MIA", pass: "TRATO_PASS_MIA", nombre: "Mi cuenta" },
  demo: { user: "TRATO_USER_DEMO", pass: "TRATO_PASS_DEMO", nombre: "Cuenta demo" },
};
const SESION_DIAS = 7;

/** Comparación de tiempo constante: no filtra cuántos caracteres coinciden. */
function mismoSecreto(a, b) {
  const x = String(a ?? "");
  const y = String(b ?? "");
  let dif = x.length === y.length ? 0 : 1;
  const n = Math.max(x.length, y.length);
  for (let i = 0; i < n; i += 1) {
    dif |= (x.charCodeAt(i) || 0) ^ (y.charCodeAt(i) || 0);
  }
  return dif === 0;
}

function base64Url(bytes) {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function deBase64Url(texto) {
  const normal = texto.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(normal + "=".repeat((4 - (normal.length % 4)) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}

async function llaveDeSesion(env) {
  const secreto = env.TRATO_SESSION_KEY;
  if (!secreto) return null;
  return crypto.subtle.importKey("raw", new TextEncoder().encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);
}

async function firmarSesion(cuenta, env) {
  const llave = await llaveDeSesion(env);
  if (!llave) return null;
  const cuerpo = JSON.stringify({ c: cuenta, exp: Math.floor(Date.now() / 1000) + SESION_DIAS * 86400 });
  const datos = base64Url(new TextEncoder().encode(cuerpo));
  const firma = new Uint8Array(await crypto.subtle.sign("HMAC", llave, new TextEncoder().encode(datos)));
  return `${datos}.${base64Url(firma)}`;
}

/** Devuelve la cuenta del token si es válido y no venció; si no, null. */
async function cuentaDeLaSesion(request, env) {
  const encabezado = request.headers.get("Authorization") ?? "";
  const token = encabezado.startsWith("Bearer ") ? encabezado.slice(7).trim() : "";
  if (!token || !token.includes(".")) return null;
  const [datos, firma] = token.split(".");
  const llave = await llaveDeSesion(env);
  if (!llave) return null;
  let valida = false;
  try {
    valida = await crypto.subtle.verify("HMAC", llave, deBase64Url(firma), new TextEncoder().encode(datos));
  } catch {
    return null;
  }
  if (!valida) return null;
  try {
    const cuerpo = JSON.parse(new TextDecoder().decode(deBase64Url(datos)));
    if (!CREDENCIALES[cuerpo.c]) return null;
    if (Number(cuerpo.exp) * 1000 < Date.now()) return null;
    return cuerpo.c;
  } catch {
    return null;
  }
}

/**
 * La credencial de jurado existe desde el primer día pero arranca cerrada: la abre Facu desde el
 * panel cuando entrega el submit. El estado vive en KV (binding DEMO) y lo cambia solo la cuenta
 * dueña, con su sesión. Si está cerrada, el login de jurado responde credenciales inválidas.
 */
const DEMO_KEY = "demo_activo";

async function juradoActivo(env) {
  if (!env.DEMO) return false;
  try {
    return (await env.DEMO.get(DEMO_KEY)) === "1";
  } catch {
    return false;
  }
}

async function estadoJurado(request, env, origin, allowed) {
  const sesion = await cuentaDeLaSesion(request, env);
  if (!sesion) return fail(401, "hace falta entrar", origin, allowed);
  if (sesion !== "mia") return fail(403, "solo la cuenta dueña cambia esto", origin, allowed);
  return new Response(JSON.stringify({ activo: await juradoActivo(env) }), {
    status: 200,
    headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

async function cambiarJurado(request, env, origin, allowed) {
  const sesion = await cuentaDeLaSesion(request, env);
  if (!sesion) return fail(401, "hace falta entrar", origin, allowed);
  if (sesion !== "mia") return fail(403, "solo la cuenta dueña cambia esto", origin, allowed);
  if (!env.DEMO) return fail(503, "falta el almacenamiento del estado", origin, allowed);
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "body is not JSON", origin, allowed);
  }
  const activo = body.activo === true;
  await env.DEMO.put(DEMO_KEY, activo ? "1" : "0");
  return new Response(JSON.stringify({ activo }), {
    status: 200,
    headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

/**
 * Invitaciones al reparto: el que arma el trato no pega direcciones a mano. Carga nombre y
 * porcentaje, y cada persona recibe un link con un id imposible de adivinar, donde pone su
 * dirección de Stellar. Solo puede tocar su dirección y solo mientras el dueño no la aprobó.
 */
const INVITE_PREFIX = "inv:";
const APP_URL = "https://rfacuuu.github.io/trato/app";

function idDeInvitacion() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return base64Url(bytes);
}

function direccionValida(direccion) {
  return /^G[A-Z2-7]{55}$/.test(String(direccion ?? "").trim());
}

async function guardarInvitacion(env, datos) {
  await env.DEMO.put(INVITE_PREFIX + datos.id, JSON.stringify(datos));
  return datos;
}

async function crearInvitacion(request, env, origin, allowed) {
  const sesion = await cuentaDeLaSesion(request, env);
  if (!sesion) return fail(401, "hace falta entrar", origin, allowed);
  if (!env.DEMO) return fail(503, "falta el almacenamiento", origin, allowed);
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "body is not JSON", origin, allowed);
  }
  const persona = body.persona ?? {};
  const datos = {
    id: idDeInvitacion(),
    trabajo: String(body.trabajo ?? "").slice(0, 120),
    precio: String(body.precio ?? "").slice(0, 20),
    moneda: String(body.moneda ?? "USDC").slice(0, 8),
    creador: String(body.creador ?? "").slice(0, 60),
    persona: { nombre: String(persona.nombre ?? "").slice(0, 60), pct: Number(persona.pct) || 0 },
    direccion: null,
    estado: "pendiente",
    creada: Date.now(),
  };
  if (!datos.trabajo || !datos.persona.nombre) return fail(400, "falta el trabajo o el nombre", origin, allowed);
  await guardarInvitacion(env, datos);
  return jsonDe({ ...datos, url: `${APP_URL}/invitacion/?id=${datos.id}` }, origin, allowed);
}

async function leerInvitacion(request, env, origin, allowed) {
  if (!env.DEMO) return fail(503, "falta el almacenamiento", origin, allowed);
  const id = new URL(request.url).searchParams.get("id") ?? "";
  const crudo = id ? await env.DEMO.get(INVITE_PREFIX + id) : null;
  if (!crudo) return fail(404, "esa invitación no existe", origin, allowed);
  return jsonDe(JSON.parse(crudo), origin, allowed);
}

async function cargarDireccion(request, env, origin, allowed) {
  if (!env.DEMO) return fail(503, "falta el almacenamiento", origin, allowed);
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "body is not JSON", origin, allowed);
  }
  const id = String(body.id ?? "");
  const crudo = id ? await env.DEMO.get(INVITE_PREFIX + id) : null;
  if (!crudo) return fail(404, "esa invitación no existe", origin, allowed);
  const datos = JSON.parse(crudo);
  if (datos.estado === "aprobada") return fail(409, "esa dirección ya está aprobada", origin, allowed);
  const direccion = String(body.direccion ?? "").trim().toUpperCase();
  if (!direccionValida(direccion)) return fail(400, "esa no es una dirección de Stellar", origin, allowed);
  datos.direccion = direccion;
  datos.estado = "cargada";
  await guardarInvitacion(env, datos);
  return jsonDe(datos, origin, allowed);
}

async function aprobarInvitacion(request, env, origin, allowed) {
  const sesion = await cuentaDeLaSesion(request, env);
  if (!sesion) return fail(401, "hace falta entrar", origin, allowed);
  if (!env.DEMO) return fail(503, "falta el almacenamiento", origin, allowed);
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "body is not JSON", origin, allowed);
  }
  const id = String(body.id ?? "");
  const crudo = id ? await env.DEMO.get(INVITE_PREFIX + id) : null;
  if (!crudo) return fail(404, "esa invitación no existe", origin, allowed);
  const datos = JSON.parse(crudo);
  if (!datos.direccion) return fail(400, "todavía no cargó su dirección", origin, allowed);
  datos.estado = body.aprobada === false ? "cargada" : "aprobada";
  await guardarInvitacion(env, datos);
  return jsonDe(datos, origin, allowed);
}

async function actualizarInvitacion(request, env, origin, allowed) {
  const sesion = await cuentaDeLaSesion(request, env);
  if (!sesion) return fail(401, "hace falta entrar", origin, allowed);
  if (!env.DEMO) return fail(503, "falta el almacenamiento", origin, allowed);
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "body is not JSON", origin, allowed);
  }
  const id = String(body.id ?? "");
  const crudo = id ? await env.DEMO.get(INVITE_PREFIX + id) : null;
  if (!crudo) return fail(404, "esa invitación no existe", origin, allowed);
  const datos = JSON.parse(crudo);
  if (body.pct !== undefined) {
    const pct = Math.round(Number(body.pct));
    if (!Number.isFinite(pct) || pct < 0 || pct > 100) return fail(400, "ese porcentaje no sirve", origin, allowed);
    datos.persona.pct = pct;
    // Si ya estaba aprobada, cambió el número: la aprobación se cae y hay que darla de nuevo.
    if (datos.estado === "aprobada") datos.estado = "cargada";
  }
  if (body.nombre !== undefined) datos.persona.nombre = String(body.nombre).slice(0, 60);
  if (body.trabajo !== undefined) datos.trabajo = String(body.trabajo).slice(0, 120);
  if (body.precio !== undefined) datos.precio = String(body.precio).slice(0, 20);
  datos.actualizada = Date.now();
  await guardarInvitacion(env, datos);
  return jsonDe(datos, origin, allowed);
}

async function anularInvitacion(request, env, origin, allowed) {
  const sesion = await cuentaDeLaSesion(request, env);
  if (!sesion) return fail(401, "hace falta entrar", origin, allowed);
  if (!env.DEMO) return fail(503, "falta el almacenamiento", origin, allowed);
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "body is not JSON", origin, allowed);
  }
  const id = String(body.id ?? "");
  if (!id) return fail(400, "falta el id", origin, allowed);
  await env.DEMO.delete(INVITE_PREFIX + id);
  return jsonDe({ id, anulada: true }, origin, allowed);
}

async function estadoInvitaciones(request, env, origin, allowed) {
  const sesion = await cuentaDeLaSesion(request, env);
  if (!sesion) return fail(401, "hace falta entrar", origin, allowed);
  if (!env.DEMO) return fail(503, "falta el almacenamiento", origin, allowed);
  const ids = (new URL(request.url).searchParams.get("ids") ?? "").split(",").filter(Boolean).slice(0, 20);
  const salida = [];
  for (const id of ids) {
    const crudo = await env.DEMO.get(INVITE_PREFIX + id);
    if (crudo) salida.push(JSON.parse(crudo));
  }
  return jsonDe({ invitaciones: salida }, origin, allowed);
}

function jsonDe(datos, origin, allowed) {
  return new Response(JSON.stringify(datos), {
    status: 200,
    headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

async function entrar(request, env, origin, allowed) {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (limited(ip)) return fail(429, "too many attempts, wait a minute", origin, allowed);

  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "body is not JSON", origin, allowed);
  }
  const usuario = String(body.usuario ?? "").trim();
  const clave = String(body.clave ?? "");
  if (!usuario || !clave) return fail(400, "usuario y clave son obligatorios", origin, allowed);

  // La de jurado solo entra si Facu la abrió desde el panel.
  if (!(await juradoActivo(env))) {
    const uDemo = env[CREDENCIALES.demo.user];
    const pDemo = env[CREDENCIALES.demo.pass];
    if (uDemo && pDemo && mismoSecreto(usuario, uDemo) && mismoSecreto(clave, pDemo)) {
      return fail(401, "usuario o clave incorrectos", origin, allowed);
    }
  }

  let cuenta = null;
  for (const [id, cred] of Object.entries(CREDENCIALES)) {
    const u = env[cred.user];
    const p = env[cred.pass];
    if (!u || !p) continue;
    // Se comparan los dos siempre, para no filtrar cuál de los dos falló.
    const okUser = mismoSecreto(usuario, u);
    const okPass = mismoSecreto(clave, p);
    if (okUser && okPass) cuenta = id;
  }
  if (!cuenta) return fail(401, "usuario o clave incorrectos", origin, allowed);

  const token = await firmarSesion(cuenta, env);
  if (!token) return fail(503, "la sesión no está configurada", origin, allowed);
  return new Response(JSON.stringify({ token, cuenta, nombre: CREDENCIALES[cuenta].nombre }), {
    status: 200,
    headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

/**
 * Entrar a la demo de jurados: un solo toque desde la app, sin usuario ni clave. Emite la misma
 * sesión firmada que /login para la cuenta demo, con el mismo tope de pedidos por IP. La cuenta
 * es de testnet y no mueve plata real, así que el camino del jurado no depende de que alguien
 * abra una credencial a mano.
 */
const JURADOS_DESDE = "2026-12-20T13:00:00Z"; // 20/12 10:00 en Argentina

async function entrarDemo(request, env, origin, allowed) {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (limited(ip)) return fail(429, "too many requests, wait a minute", origin, allowed);
  const desde = Date.parse(env.TRATO_JURADOS_DESDE || JURADOS_DESDE);
  if (Number.isFinite(desde) && Date.now() < desde) {
    return fail(403, "El acceso para jurados se habilita el 20/12 a las 10:00.", origin, allowed);
  }
  const token = await firmarSesion("demo", env);
  if (!token) return fail(503, "la sesión no está configurada", origin, allowed);
  return new Response(JSON.stringify({ token, cuenta: "demo", nombre: CREDENCIALES.demo.nombre }), {
    status: 200,
    headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

/** La cuenta de la sesión elige el secreto: no hay forma de pedir otra llave. */
const CUENTAS = {
  demo: "STELLAR_SECRET_DEMO",
  mia: "STELLAR_SECRET_MIA",
};

/** Tope diario por isolate: el sitio es público y esa cuenta paga la comisión de cada entrega. */
let firmadas = { dia: "", cuantas: 0 };

const BASE32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function base32(texto) {
  let bits = 0;
  let valor = 0;
  const salida = [];
  for (const letra of String(texto).replace(/=+$/, "")) {
    const indice = BASE32.indexOf(letra.toUpperCase());
    if (indice < 0) throw new Error("dirección de Stellar inválida");
    valor = (valor << 5) | indice;
    bits += 5;
    if (bits >= 8) {
      salida.push((valor >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return new Uint8Array(salida);
}

function crc16(bytes) {
  let crc = 0;
  for (const byte of bytes) {
    crc ^= byte << 8;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc;
}

/** "C..." o "G..." -> los 32 bytes que van adentro de la transacción. */
function claveDeDireccion(direccion) {
  const crudo = base32(direccion);
  if (crudo.length !== 35) throw new Error("dirección de Stellar inválida");
  const cuerpo = crudo.slice(0, 33);
  const control = crudo[33] | (crudo[34] << 8);
  if (crc16(cuerpo) !== control) throw new Error("dirección de Stellar inválida");
  return cuerpo.slice(1);
}

function bytesDeBase64(texto) {
  const binario = atob(String(texto));
  const bytes = new Uint8Array(binario.length);
  for (let i = 0; i < binario.length; i += 1) bytes[i] = binario.charCodeAt(i);
  return bytes;
}

function base64DeBytes(bytes) {
  let binario = "";
  for (const byte of bytes) binario += String.fromCharCode(byte);
  return btoa(binario);
}

function hexDeBytes(bytes) {
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function iguales(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return false;
  return true;
}

/** Lector XDR mínimo: lo justo para llegar a la operación sin interpretar los argumentos. */
function lectorXdr(bytes) {
  let posicion = 0;
  const u32 = () => {
    if (posicion + 4 > bytes.length) throw new Error("transacción incompleta");
    const valor = (bytes[posicion] << 24) | (bytes[posicion + 1] << 16) | (bytes[posicion + 2] << 8) | bytes[posicion + 3];
    posicion += 4;
    return valor >>> 0;
  };
  const saltar = (cuantos) => {
    if (posicion + cuantos > bytes.length) throw new Error("transacción incompleta");
    posicion += cuantos;
  };
  const opaco = (cuantos) => {
    if (posicion + cuantos > bytes.length) throw new Error("transacción incompleta");
    const trozo = bytes.slice(posicion, posicion + cuantos);
    posicion += cuantos;
    return trozo;
  };
  const cadena = () => {
    const largo = u32();
    const trozo = opaco(largo);
    saltar((4 - (largo % 4)) % 4);
    return trozo;
  };
  const cuenta = () => {
    const tipo = u32();
    if (tipo === 0) return opaco(32);
    if (tipo === 256) {
      const clave = opaco(32);
      saltar(8);
      return clave;
    }
    throw new Error("la cuenta de origen no es una cuenta simple");
  };
  return { u32, saltar, opaco, cadena, cuenta };
}

/** Devuelve el dueño, el contrato invocado y el nombre de la función de la única operación. */
function leerTransaccion(bytes) {
  const l = lectorXdr(bytes);
  if (l.u32() !== 2) throw new Error("no es una transacción común");
  const origen = l.cuenta();
  l.u32(); // comisión
  l.saltar(8); // secuencia
  const condiciones = l.u32();
  if (condiciones === 1) l.saltar(16);
  else if (condiciones === 2) l.saltar(8);
  else if (condiciones === 3) l.saltar(8);
  else if (condiciones === 4) l.saltar(8);
  else if (condiciones === 5) l.saltar(4);
  else if (condiciones === 6) {
    if (l.u32()) l.saltar(16);
    if (l.u32()) l.saltar(8);
    if (l.u32()) l.saltar(8);
    l.saltar(8);
    l.saltar(4);
    const extras = l.u32();
    for (let i = 0; i < extras; i += 1) {
      const tipo = l.u32();
      l.saltar(32);
      if (tipo === 3) l.cadena();
    }
  } else if (condiciones !== 0) throw new Error("condiciones de la transacción inválidas");

  const memo = l.u32();
  if (memo === 1) l.cadena();
  else if (memo === 2) l.saltar(8);
  else if (memo === 3 || memo === 4) l.saltar(32);
  else if (memo !== 0) throw new Error("memo inválido");

  const operaciones = l.u32();
  if (operaciones !== 1) throw new Error("la transacción tiene que tener una sola operación");
  if (l.u32()) l.cuenta(); // el origen de la operación, si lo trae
  if (l.u32() !== 24) throw new Error("la operación no invoca un contrato");
  if (l.u32() !== 0) throw new Error("la operación no invoca un contrato existente");
  // SCAddress es una unión: 1 es contrato y atrás viene el id de 32 bytes.
  if (l.u32() !== 1) throw new Error("la operación no invoca un contrato existente");
  const contrato = l.opaco(32);
  const funcion = new TextDecoder().decode(l.cadena());
  return { origen, contrato, funcion };
}

/** El hash que se firma: network id + tipo de sobre + la transacción, sin la lista de firmas. */
async function hashDeFirma(bytes) {
  if (bytes.length < 12) throw new Error("transacción incompleta");
  const cola = bytes.slice(bytes.length - 4);
  if (cola[0] || cola[1] || cola[2] || cola[3]) throw new Error("la transacción ya viene firmada");
  const cuerpo = bytes.slice(4, bytes.length - 4);
  const red = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(STELLAR_TESTNET)));
  const datos = new Uint8Array(red.length + 4 + cuerpo.length);
  datos.set(red, 0);
  datos.set([0, 0, 0, 2], red.length);
  datos.set(cuerpo, red.length + 4);
  return new Uint8Array(await crypto.subtle.digest("SHA-256", datos));
}

/** Ed25519 en WebCrypto pide la llave privada en PKCS#8: 16 bytes de encabezado y la semilla. */
async function firmarConSecreto(hash, secreto) {
  const crudo = base32(secreto);
  if (crudo.length !== 35) throw new Error("la llave de esa cuenta no es válida");
  const semilla = crudo.slice(1, 33);
  const pkcs8 = new Uint8Array([
    0x30, 0x2e, 0x02, 0x01, 0x00, 0x30, 0x05, 0x06, 0x03, 0x2b, 0x65, 0x70, 0x04, 0x22, 0x04, 0x20, ...semilla,
  ]);
  const llave = await crypto.subtle.importKey("pkcs8", pkcs8, { name: "Ed25519" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign({ name: "Ed25519" }, llave, hash));
}

/** La firma tiene que corresponder a la cuenta que trae la transacción: si no, no sirve. */
async function firmaEsDeLaCuenta(hash, firma, clavePublica) {
  const llave = await crypto.subtle.importKey("raw", clavePublica, { name: "Ed25519" }, false, ["verify"]);
  return crypto.subtle.verify({ name: "Ed25519" }, llave, firma, hash);
}

async function firmarTransaccion(request, env, origin, allowed) {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (limited(ip)) return fail(429, "too many requests, wait a minute", origin, allowed);

  const raw = await request.text();
  if (raw.length > MAX_XDR_BYTES) return fail(413, "body too large", origin, allowed);

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return fail(400, "body is not JSON", origin, allowed);
  }

  const cuenta = String(payload.cuenta ?? "");
  if (!CUENTAS[cuenta]) return fail(400, "unknown account", origin, allowed);

  // Autorización: sin sesión válida no se firma, y la cuenta pedida tiene que ser la de la sesión.
  const sesion = await cuentaDeLaSesion(request, env);
  if (!sesion) return fail(401, "hace falta entrar con usuario y clave", origin, allowed);
  if (sesion !== cuenta) return fail(403, "esa cuenta no es la de la sesión", origin, allowed);

  const secreto = env[CUENTAS[cuenta]];
  if (!secreto) return fail(500, `${CUENTAS[cuenta]} is not set`, origin, allowed);
  if (typeof payload.xdr !== "string" || !payload.xdr) return fail(400, "missing xdr", origin, allowed);

  let bytes;
  try {
    bytes = bytesDeBase64(payload.xdr);
  } catch {
    return fail(400, "xdr is not base64", origin, allowed);
  }

  let transaccion;
  try {
    transaccion = leerTransaccion(bytes);
  } catch (error) {
    return fail(400, error.message, origin, allowed);
  }

  if (!iguales(transaccion.contrato, claveDeDireccion(TRATO_CONTRACT))) {
    return fail(400, "that transaction does not call the Trato contract", origin, allowed);
  }
  if (transaccion.funcion !== "create_delivery") {
    return fail(400, "that transaction does not create a delivery", origin, allowed);
  }

  // La clave de idempotencia la manda la app por intención: misma entrega, misma acción. Un
  // reintento con la misma clave devuelve la transacción que ya salió, sin firmar otra.
  const idem = String(request.headers.get("Idempotency-Key") ?? "").trim();
  const conClave = claveValida(idem) && ["pay", "claim", "close"].includes(String(input?.action));
  if (conClave) {
    const previo = await leerIdempotencia(env, cuenta, idem);
    if (yaResuelta(previo)) {
      return new Response(JSON.stringify({ hash: previo.hash, repetida: true }), {
        status: 200,
        headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store", "X-Trato-Replay": "1" },
      });
    }
    if (enCurso(previo)) return fail(409, "Esa operación ya está en curso. Esperá la confirmación antes de reintentar.", origin, allowed);
    await marcarEnCurso(env, cuenta, idem, input.action);
  }

  const hoy = new Date().toISOString().slice(0, 10);
  if (firmadas.dia !== hoy) firmadas = { dia: hoy, cuantas: 0 };
  if (firmadas.cuantas >= MAX_SIGNED_PER_DAY) {
    return fail(429, "the daily limit of signed deliveries was reached", origin, allowed);
  }

  let hash;
  let firma;
  try {
    hash = await hashDeFirma(bytes);
    firma = await firmarConSecreto(hash, secreto);
  } catch (error) {
    return fail(400, error.message, origin, allowed);
  }

  if (!(await firmaEsDeLaCuenta(hash, firma, transaccion.origen))) {
    return fail(403, "that account does not sign for this session", origin, allowed);
  }

  firmadas.cuantas += 1;
  return new Response(JSON.stringify({ signature: base64DeBytes(firma), hash: hexDeBytes(hash) }), {
    status: 200,
    headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}


// ---------- cotización, API y webhooks para estudios ----------

/** Dirección de Stellar -> cuenta de la app. Solo hay dos, las del demo. */
function cuentaDeDireccion(direccion) {
  for (const [id, address] of Object.entries(testnet.accounts)) if (address === direccion) return id;
  return null;
}

async function cotizacion(request, env, origin, allowed) {
  try {
    const d = await cotizacionArs(env);
    return jsonDe(
      {
        ars: d.ars,
        compra: d.compra ?? null,
        casa: d.casa ?? "blue",
        fuente: d.fuente ?? "dolarapi.com",
        actualizado: d.actualizado ?? null,
        leido: new Date(d.at).toISOString(),
        vieja: Boolean(d.vieja),
      },
      origin,
      allowed,
    );
  } catch {
    return fail(503, "No pude leer la cotización del dólar. Probá en un minuto.", origin, allowed);
  }
}

/**
 * La API para estudios: crear una entrega y leer las de la cuenta con el token de sesión.
 * Es la misma firma que usa la app, así que el contrato y sus reglas no cambian: solo cambia
 * quién arma la llamada.
 */
async function apiDeliveries(request, env, origin, allowed) {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (limited(ip)) return fail(429, "too many requests, wait a minute", origin, allowed);
  const cuenta = await cuentaDeLaSesion(request, env);
  if (!cuenta) return fail(401, "Falta el token de sesión: Authorization: Bearer <token>.", origin, allowed);
  const direccion = testnet.accounts[cuenta];

  if (request.method === "GET") {
    try {
      const entregas = await listDeliveries(direccion, 20);
      return jsonDe({ cuenta, direccion, entregas }, origin, allowed);
    } catch {
      return fail(502, "No pude leer Stellar testnet.", origin, allowed);
    }
  }

  let body;
  try {
    const raw = await request.text();
    if (raw.length > 4096) return fail(413, "Solicitud demasiado larga.", origin, allowed);
    body = JSON.parse(raw);
  } catch {
    return fail(400, "El cuerpo no es JSON.", origin, allowed);
  }

  const idem = String(request.headers.get("Idempotency-Key") ?? "").trim();
  const conClave = claveValida(idem);
  if (conClave) {
    const previo = await leerIdempotencia(env, cuenta, idem);
    if (yaResuelta(previo)) {
      return jsonDe({ id: previo.id ?? null, hash: previo.hash, estado: "SUCCESS", repetida: true }, origin, allowed);
    }
    if (enCurso(previo)) return fail(409, "Esa operación ya está en curso. Esperá la confirmación.", origin, allowed);
    await marcarEnCurso(env, cuenta, idem, "create_delivery");
  }

  const entrada = {
    action: "create_delivery",
    title: typeof body.title === "string" ? body.title : "",
    price: String(body.price ?? ""),
    splits: Array.isArray(body.splits)
      ? body.splits.map((s) => ({ address: String(s?.address ?? "").trim().toUpperCase(), bps: Number(s?.bps) }))
      : [],
  };

  try {
    const { hash } = await submitDelivery(entrada, env[CUENTAS[cuenta]], direccion);
    const confirmada = await waitForTransaction(hash);
    const id = confirmada.status === "SUCCESS" && Number.isSafeInteger(Number(confirmada.value)) ? Number(confirmada.value) : null;
    if (conClave) await guardarResultado(env, cuenta, idem, { hash, id });
    return jsonDe({ id, hash, estado: confirmada.status }, origin, allowed);
  } catch (error) {
    if (conClave && !(error instanceof DeliveryError && error.hash)) await olvidar(env, cuenta, idem);
    if (!(error instanceof DeliveryError)) return fail(502, "No pude consultar Stellar testnet.", origin, allowed);
    return new Response(JSON.stringify({ error: { message: error.message }, hash: error.hash }), {
      status: error.status,
      headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }
}

async function apiWebhooks(request, env, origin, allowed) {
  const cuenta = await cuentaDeLaSesion(request, env);
  if (!cuenta) return fail(401, "Falta el token de sesión: Authorization: Bearer <token>.", origin, allowed);
  if (!env.DEMO) return fail(503, "Falta el almacenamiento de webhooks.", origin, allowed);

  if (request.method === "GET") return jsonDe({ webhooks: await leerWebhooks(env, cuenta) }, origin, allowed);

  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "El cuerpo no es JSON.", origin, allowed);
  }
  const url = String(body?.url ?? "").trim();
  if (!urlValida(url)) return fail(400, "Mandá una URL https pública (no localhost).", origin, allowed);

  if (body?.quitar === true) return jsonDe({ webhooks: await quitarWebhook(env, cuenta, url) }, origin, allowed);
  try {
    const webhooks = await agregarWebhook(env, cuenta, url);
    if (body?.ping === true) {
      const envio = await avisar(
        env,
        [cuenta],
        {
          evento: "ping",
          entrega: 0,
          proyecto: "Prueba de webhook de Trato",
          estado: "Created",
          monto: "0",
          quien: testnet.accounts[cuenta],
          hash: "",
          cuando: new Date().toISOString(),
        },
        url,
      );
      return jsonDe({ webhooks, ping: envio[0] ?? null }, origin, allowed);
    }
    return jsonDe({ webhooks }, origin, allowed);
  } catch (error) {
    return fail(409, error.message ?? "No pude guardar el webhook.", origin, allowed);
  }
}

/**
 * El aviso que sale cuando una entrega se paga, se cobra o se cierra. Va a los webhooks de la
 * cuenta que firmó y a los del dueño de la entrega. Corre con ctx.waitUntil: la respuesta al
 * navegador no espera a que el estudio conteste.
 */
async function avisarDeOperacion(env, cuenta, input, hash) {
  try {
    const vista = await readDeliveryView(input.id);
    const evento = {
      evento: input.action === "pay" ? "deposito" : input.action === "claim" ? "cobro" : "cierre",
      entrega: vista.id,
      proyecto: vista.metadata,
      estado: vista.status,
      monto: vista.price,
      cobrado: vista.paidOut,
      quien: testnet.accounts[cuenta],
      hash,
      cuando: new Date().toISOString(),
    };
    await avisar(env, [cuenta, cuentaDeDireccion(vista.owner)], evento);
  } catch {
    /* el aviso no puede tumbar la operación que lo disparó */
  }
}

async function transactDelivery(request, env, origin, allowed, ctx) {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (limited(ip)) return fail(429, "too many requests, wait a minute", origin, allowed);
  const cuenta = await cuentaDeLaSesion(request, env);
  if (cuenta !== "mia" && cuenta !== "demo") return fail(401, "Entrá a Trato para firmar.", origin, allowed);
  let input;
  try {
    const raw = await request.text();
    if (raw.length > 4096) return fail(413, "Solicitud demasiado larga.", origin, allowed);
    input = JSON.parse(raw);
  } catch { return fail(400, "Solicitud inválida.", origin, allowed); }

  // La clave de idempotencia la manda la app por intención: misma entrega, misma acción. Un
  // reintento con la misma clave devuelve la transacción que ya salió, sin firmar otra.
  const idem = String(request.headers.get("Idempotency-Key") ?? "").trim();
  const conClave = claveValida(idem) && ["pay", "claim", "close"].includes(String(input?.action));
  if (conClave) {
    const previo = await leerIdempotencia(env, cuenta, idem);
    if (yaResuelta(previo)) {
      return new Response(JSON.stringify({ hash: previo.hash, repetida: true }), {
        status: 200,
        headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store", "X-Trato-Replay": "1" },
      });
    }
    if (enCurso(previo)) return fail(409, "Esa operación ya está en curso. Esperá la confirmación antes de reintentar.", origin, allowed);
    await marcarEnCurso(env, cuenta, idem, input.action);
  }

  const hoy = new Date().toISOString().slice(0, 10);
  if (firmadas.dia !== hoy) firmadas = { dia: hoy, cuantas: 0 };
  if (firmadas.cuantas >= MAX_SIGNED_PER_DAY) return fail(429, "Límite diario de firmas alcanzado.", origin, allowed);
  firmadas.cuantas += 1;
  try {
    const salida = await submitDelivery(input, env[CUENTAS[cuenta]], testnet.accounts[cuenta]);
    if (conClave) await guardarResultado(env, cuenta, idem, { hash: salida.hash });
    if (["pay", "claim", "close"].includes(input.action)) {
      const aviso = avisarDeOperacion(env, cuenta, input, salida.hash);
      if (ctx?.waitUntil) ctx.waitUntil(aviso);
      else await aviso;
    }
    return jsonDe(salida, origin, allowed);
  } catch (error) {
    if (conClave && !(error instanceof DeliveryError && error.hash)) await olvidar(env, cuenta, idem);
    if (!(error instanceof DeliveryError) || !error.hash) firmadas.cuantas -= 1;
    if (!(error instanceof DeliveryError)) return fail(502, "No pude consultar Stellar testnet.", origin, allowed);
    return new Response(JSON.stringify({ error: { message: error.message }, hash: error.hash }), {
      status: error.status,
      headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }
}

/** Per-isolate counters: a best-effort limit, not a global quota. */
const hits = new Map();

function list(value, fallback) {
  const items = String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return items.length ? items : fallback;
}

function cors(origin, allowed) {
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, Idempotency-Key",
    "Access-Control-Expose-Headers": "X-Trato-Replay",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  // Siempre se responde con CORS. Si el origen está en la lista se lo devuelve tal cual; si no
  // (o si el navegador no manda Origin, como los WebView de Telegram), va "*". Sin esto el
  // navegador convierte un 403 en "Failed to fetch" y no se puede leer el error real.
  headers["Access-Control-Allow-Origin"] = allowed.includes(origin) ? origin : "*";
  return headers;
}

function fail(status, message, origin, allowed) {
  return new Response(JSON.stringify({ error: { message, type: "trato_gateway" } }), {
    status,
    headers: { ...cors(origin, allowed), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

function limited(ip) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    hits.set(ip, { start: now, count: 1 });
    if (hits.size > 5000) hits.clear();
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get("Origin") ?? "";
    const allowed = list(env.ALLOWED_ORIGINS, ["https://rfacuuu.github.io"]);
    const ruta = new URL(request.url).pathname;
    const provider = PROVIDERS[ruta];

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors(origin, allowed) });
    }
    const rutaGet = ["/admin/jurado", "/invite", "/invites", "/rates", "/api/deliveries", "/api/webhooks"].includes(
      new URL(request.url).pathname,
    );
    if (request.method !== "POST" && !(rutaGet && request.method === "GET")) {
      return fail(405, "only POST", origin, allowed);
    }
    if (ruta === "/login") return entrar(request, env, origin, allowed);
    if (ruta === "/demo") return entrarDemo(request, env, origin, allowed);
    if (ruta === "/invite") {
      if (request.method === "GET") return leerInvitacion(request, env, origin, allowed);
      return crearInvitacion(request, env, origin, allowed);
    }
    if (ruta === "/invite/address") return cargarDireccion(request, env, origin, allowed);
    if (ruta === "/invite/approve") return aprobarInvitacion(request, env, origin, allowed);
    if (ruta === "/invite/update") return actualizarInvitacion(request, env, origin, allowed);
    if (ruta === "/invite/void") return anularInvitacion(request, env, origin, allowed);
    if (ruta === "/invites") return estadoInvitaciones(request, env, origin, allowed);
    if (ruta === "/admin/jurado") {
      return request.method === "GET" ? estadoJurado(request, env, origin, allowed) : cambiarJurado(request, env, origin, allowed);
    }
    if (ruta === "/rates") return cotizacion(request, env, origin, allowed);
    if (ruta === "/api/deliveries") return apiDeliveries(request, env, origin, allowed);
    if (ruta === "/api/webhooks") return apiWebhooks(request, env, origin, allowed);
    if (ruta === "/delivery/transaction") return transactDelivery(request, env, origin, allowed, ctx);
    if (ruta === "/sign") return firmarTransaccion(request, env, origin, allowed);
    if (!provider) return fail(404, "unknown route", origin, allowed);

    const key = env[provider.secret];
    if (!key) return fail(500, `${provider.secret} is not set`, origin, allowed);

    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    if (limited(ip)) return fail(429, "too many requests, wait a minute", origin, allowed);

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return fail(413, "body too large", origin, allowed);

    let payload;
    try {
      payload = JSON.parse(raw);
    } catch {
      return fail(400, "body is not JSON", origin, allowed);
    }

    const messages = Array.isArray(payload.messages) ? payload.messages.slice(-MAX_MESSAGES) : [];
    if (!messages.length) return fail(400, "no messages", origin, allowed);
    for (const message of messages) {
      if (typeof message?.content !== "string" || message.content.length > MAX_CONTENT_CHARS) {
        return fail(400, "message content is missing or too long", origin, allowed);
      }
      if (!["system", "user", "assistant"].includes(message.role)) {
        return fail(400, "unknown role", origin, allowed);
      }
    }

    // The allowlist lives in code, per provider: a stranger cannot point this at an expensive model.
    const model = provider.models.includes(payload.model) ? payload.model : provider.models[0];
    const maxTokens = Math.min(Number(payload.max_tokens) || MAX_TOKENS_CAP, MAX_TOKENS_CAP);
    const temperature = Math.min(Math.max(Number(payload.temperature) || 0.4, 0), 1);

    const upstream = await fetch(provider.upstream, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: payload.stream ? "text/event-stream" : "application/json",
      },
      body: JSON.stringify({
        model,
        temperature,
        max_tokens: maxTokens,
        stream: Boolean(payload.stream),
        messages,
      }),
    });

    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        ...cors(origin, allowed),
        "Content-Type": upstream.headers.get("Content-Type") ?? "application/json",
        "Cache-Control": "no-store",
      },
    });
  },
};
