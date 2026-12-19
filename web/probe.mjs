import puppeteer from "puppeteer-core";
const base = process.argv[2];
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await p.goto(base, { waitUntil: "domcontentloaded" });
const muestras = [];
for (const ms of [0, 120, 260, 500, 900, 1400]) {
  await new Promise((r) => setTimeout(r, ms ? 120 : 0));
  muestras.push(await p.evaluate(() => ({
    t: Math.round(performance.now()),
    total: document.querySelector(".saldo-total")?.textContent,
    cobrable: document.querySelectorAll(".saldo-legend b")[0]?.textContent,
    enCamino: document.querySelectorAll(".saldo-legend b")[1]?.textContent,
    fila: (() => { const f = document.querySelector(".hist-row.entra"); return f ? getComputedStyle(f).opacity + "/" + getComputedStyle(f).filter : null; })(),
    beam: (() => { const c = document.querySelector(".pstrip .mini-card.beam"); if (!c) return null; const s = getComputedStyle(c, "::after"); return s.animationName + " " + s.animationDuration; })(),
  })));
}
console.log(JSON.stringify(muestras, null, 1));
await new Promise((r) => setTimeout(r, 400));
const strip = await p.$(".pstrip");
if (strip) await strip.screenshot({ path: "/tmp/strip.png" });
const hist = await p.$(".historial");
if (hist) await hist.screenshot({ path: "/tmp/hist.png" });
await b.close();
