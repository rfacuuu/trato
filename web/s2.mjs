import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4408/trato/app/proyectos/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto(B, { waitUntil: "domcontentloaded" });
await new Promise((r) => setTimeout(r, 2500));
const info = await p.evaluate(() => {
  const els = [...document.querySelectorAll(".proy .screen > *, .proy .pcard, .proy .label")];
  const last = els.slice(-6).map((el) => ({ cls: el.className.toString().slice(0, 30), top: +el.getBoundingClientRect().top.toFixed(0), bottom: +el.getBoundingClientRect().bottom.toFixed(0), text: (el.textContent || "").trim().slice(0, 22) }));
  const scr = document.querySelector(".proy .screen");
  return { docH: document.documentElement.scrollHeight, last, screenScrollH: scr.scrollHeight, screenClientH: scr.clientHeight, tabbar: document.querySelector(".tabbar")?.getBoundingClientRect().top };
});
await p.evaluate(() => window.scrollTo(0, 99999));
await new Promise((r) => setTimeout(r, 400));
await p.screenshot({ path: "/tmp/scroll-bottom.png" });
console.log(JSON.stringify(info, null, 1));
await b.close();
