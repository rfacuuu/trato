import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto(process.argv[2], { waitUntil: "domcontentloaded" });
await p.waitForFunction(() => document.querySelectorAll(".hist-row.entra").length > 0, { timeout: 30000 });
const m = [];
for (let i = 0; i < 8; i++) {
  m.push(await p.evaluate(() => [...document.querySelectorAll(".hist-row.entra")].slice(0, 4).map((f) => getComputedStyle(f).opacity.slice(0, 4) + "/" + getComputedStyle(f).filter.replace("blur(", "b"))));
  await new Promise((r) => setTimeout(r, 70));
}
console.log(JSON.stringify(m));
await new Promise((r) => setTimeout(r, 700));
const hist = await p.$(".historial");
if (hist) await hist.screenshot({ path: "/tmp/hist-mobile.png" });
await p.evaluate(() => window.scrollTo(0, 0));
const strip = await p.$(".pstrip");
if (strip) await strip.screenshot({ path: "/tmp/strip-mobile.png" });
await p.screenshot({ path: "/tmp/inicio-mobile.png" });
await b.close();
