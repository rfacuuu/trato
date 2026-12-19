import puppeteer from "puppeteer-core";
const URL = "https://rfacuuu.github.io/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
async function shot(w, h, path, prep, sel) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
  await p.goto(URL, { waitUntil: "domcontentloaded" });
  if (prep) await prep(p);
  await new Promise((r) => setTimeout(r, 4500));
  if (sel) { const el = await p.$(sel); if (el) await el.screenshot({ path }); else await p.screenshot({ path }); }
  else await p.screenshot({ path });
  await p.close();
}
const vacio = async (p) => { await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: "domcontentloaded" }); };
await shot(1440, 900, "/tmp/d-inicio.png", null, null);
await shot(1440, 900, "/tmp/d-hist.png", null, ".historial");
await shot(1440, 900, "/tmp/d-agente.png", null, null);
await shot(1440, 900, "/tmp/d-agente-vacio.png", vacio, null);
await shot(390, 844, "/tmp/m-hist.png", null, ".historial");
await shot(390, 844, "/tmp/m-agente.png", null, null);
await b.close();
console.log("ok");
