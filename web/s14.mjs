import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4415/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const screens = [["inicio", B], ["enviar", B + "?tab=enviar"], ["recibir", B + "?tab=recibir"], ["agente", B + "?tab=agente"], ["proyectos", B + "proyectos/"], ["proyecto", B + "proyectos/?pantalla=admin-proyecto"]];
for (const [name, url] of screens) {
  for (const [w, h, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
    const p = await b.newPage();
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
    await p.goto(url, { waitUntil: "domcontentloaded" });
    await new Promise((r) => setTimeout(r, 2500));
    await p.screenshot({ path: `/tmp/q-${name}-${tag}.png` });
    await p.close();
  }
}
await b.close(); console.log("ok");
