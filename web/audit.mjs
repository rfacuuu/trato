import puppeteer from "puppeteer-core";
const B = "https://rfacuuu.github.io/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const shots = [
  ["inicio", B, 0], ["inicio", B, 400],
  ["enviar", B + "?tab=enviar", 0], ["recibir", B + "?tab=recibir", 0],
  ["agente", B + "?tab=agente", 0], ["proyectos", B + "proyectos/", 0], ["proyectos", B + "proyectos/", 200],
  ["proyecto", B + "proyectos/?pantalla=admin-proyecto", 0], ["proyecto", B + "proyectos/?pantalla=admin-proyecto", 300],
];
for (const [name, url, y] of shots) {
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 3000));
  if (y) { await p.evaluate((yy) => window.scrollTo(0, yy), y); await new Promise((r) => setTimeout(r, 700)); }
  await p.screenshot({ path: `/tmp/a-${name}-${y}.png` });
  await p.close();
}
const p2 = await b.newPage();
await p2.setViewport({ width: 375, height: 667, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
for (const [name, url] of [["inicio", B], ["enviar", B + "?tab=enviar"], ["proyecto", B + "proyectos/?pantalla=admin-proyecto"]]) {
  await p2.goto(url, { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2800));
  await p2.screenshot({ path: `/tmp/b-${name}.png` });
}
await b.close(); console.log("ok");
