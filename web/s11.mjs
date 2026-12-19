import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4412/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [w, h] of [[390, 844], [1440, 900]]) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await p.goto(B, { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2200));
  const hero = await p.evaluate(() => { const b = document.querySelector(".brand .trato-lockup").getBoundingClientRect(); const av = document.querySelector(".avatar").getBoundingClientRect(); return { brandTop: +b.top.toFixed(1), brandLeft: +b.left.toFixed(1), avTop: +av.top.toFixed(1), heroH: +document.querySelector(".hero").getBoundingClientRect().height.toFixed(1) }; });
  await p.goto(B + "?tab=enviar", { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2000));
  const head = await p.evaluate(() => { const b = document.querySelector(".brand .trato-lockup").getBoundingClientRect(); const av = document.querySelector(".avatar").getBoundingClientRect(); const g = document.querySelector(".grad-top").getBoundingClientRect(); return { brandTop: +b.top.toFixed(1), brandLeft: +b.left.toFixed(1), avTop: +av.top.toFixed(1), headH: +g.height.toFixed(1) }; });
  console.log(w, JSON.stringify({ hero, head }));
  await p.close();
}
await b.close();
