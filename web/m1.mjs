import puppeteer from "puppeteer-core";
const B = "https://rfacuuu.github.io/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
for (const [name, url] of [["inicio", B], ["enviar", B + "?tab=enviar"], ["recibir", B + "?tab=recibir"], ["agente", B + "?tab=agente"], ["proyectos", B + "proyectos/"]]) {
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2200));
  const info = await p.evaluate(() => {
    const tb = document.querySelector(".topbar");
    const app = document.querySelector(".app");
    const main = document.querySelector(".main");
    const first = main ? main.firstElementChild : null;
    const r = (el) => el ? { top: +el.getBoundingClientRect().top.toFixed(1), h: +el.getBoundingClientRect().height.toFixed(1), cls: el.className?.toString?.().slice(0, 40), tag: el.tagName, text: (el.textContent || "").trim().slice(0, 30) } : null;
    return { topbar: r(tb), app: app ? getComputedStyle(app).padding : null, mainTop: main ? +main.getBoundingClientRect().top.toFixed(1) : null, first: r(first), firstKids: main ? [...main.children].slice(0, 3).map(r) : null };
  });
  console.log(name, JSON.stringify(info));
}
await b.close();
