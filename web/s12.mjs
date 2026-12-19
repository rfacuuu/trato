import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4413/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const screens = [["inicio", B], ["enviar", B + "?tab=enviar"], ["agente", B + "?tab=agente"], ["proyectos", B + "proyectos/"]];
for (const [name, url] of screens) {
  for (const [w, h, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
    const p = await b.newPage();
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
    await p.goto(url, { waitUntil: "domcontentloaded" });
    await new Promise((r) => setTimeout(r, 2400));
    await p.screenshot({ path: `/tmp/n2-${name}-${tag}.png` });
    await p.close();
  }
}
const p = await b.newPage();
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto(B, { waitUntil: "domcontentloaded" });
await new Promise((r) => setTimeout(r, 2200));
const m = await p.evaluate(() => ({ brandTop: +document.querySelector(".brand .trato-lockup").getBoundingClientRect().top.toFixed(1) }));
console.log("hero brandTop", JSON.stringify(m));
await b.close();
