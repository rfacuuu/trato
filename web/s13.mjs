import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4414/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const screens = [["enviar", B + "?tab=enviar"], ["recibir", B + "?tab=recibir"], ["agente", B + "?tab=agente"], ["proyectos", B + "proyectos/"], ["admin-proyecto", B + "proyectos/?pantalla=admin-proyecto"]];
for (const [name, url] of screens) {
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2400));
  await p.screenshot({ path: `/tmp/p-${name}-m.png` });
  await p.close();
}
await b.close(); console.log("ok");
