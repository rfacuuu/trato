// Copia a out/ la lista de entregas de prueba, para que el panel del dueño (docs/panel.html)
// pueda marcarlas sin tener una segunda copia a mano. La fuente es una sola:
// web/src/lib/entregas-de-prueba.ts.
import { readFileSync, writeFileSync } from "node:fs";

const fuente = readFileSync("src/lib/entregas-de-prueba.ts", "utf8");
const ids = [...fuente.matchAll(/\{\s*id:\s*(\d+)\s*,\s*motivo:/g)].map((m) => Number(m[1]));

if (ids.length < 10) {
  throw new Error(`No pude leer la lista de entregas de prueba (${ids.length} ids).`);
}

writeFileSync(
  "out/entregas-de-prueba.json",
  JSON.stringify({ fuente: "web/src/lib/entregas-de-prueba.ts", ids }, null, 2) + "\n",
);
console.log("entregas-de-prueba.json:", ids.length, "ids");
