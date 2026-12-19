// Escribe out/version.json con el id del build que quedó inlined en el HTML.
import { writeFileSync } from "node:fs";

const build = process.env.NEXT_PUBLIC_BUILD_ID ?? "dev";
writeFileSync(
  "out/version.json",
  JSON.stringify({ build, builtAt: new Date().toISOString() }, null, 2) + "\n",
);
console.log("version.json:", build);
