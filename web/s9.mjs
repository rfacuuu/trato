import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4410/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [w, h] of [[390, 844], [1440, 900]]) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await p.goto(B, { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2400));
  const hero = await p.evaluate(() => {
    const el = document.querySelector(".hero");
    const r = el.getBoundingClientRect();
    return { h: +r.height.toFixed(1), bg: getComputedStyle(el).backgroundImage.slice(0, 80) };
  });
  await p.goto(B + "?tab=enviar", { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2000));
  const head = await p.evaluate(() => {
    const el = document.querySelector(".grad-top");
    const r = el.getBoundingClientRect();
    const first = document.querySelector(".main > *:not(.topbar)");
    return { h: +r.height.toFixed(1), top: +r.top.toFixed(1), firstTop: first ? +first.getBoundingClientRect().top.toFixed(1) : null };
  });
  console.log(w, JSON.stringify({ hero, head }));
  await p.close();
}
await b.close();
