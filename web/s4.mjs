import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.goto("https://rfacuuu.github.io/trato/app/proyectos/", { waitUntil: "domcontentloaded" });
await new Promise((r) => setTimeout(r, 3000));
const out = await p.evaluate(() => {
  const chain = [];
  let el = document.elementFromPoint(195, 400);
  while (el && el !== document.documentElement) {
    const s = getComputedStyle(el);
    chain.push({ tag: el.tagName, cls: (el.className || "").toString().slice(0, 40), overflow: s.overflow, position: s.position, touchAction: s.touchAction, overscroll: s.overscrollBehavior, h: s.height, inset: `${s.top},${s.bottom}`, z: s.zIndex });
    el = el.parentElement;
  }
  // any fixed/absolute full-screen layers?
  const layers = [...document.querySelectorAll("body *")].filter((e) => {
    const s = getComputedStyle(e);
    const r = e.getBoundingClientRect();
    return (s.position === "fixed" || s.position === "absolute") && r.width > 300 && r.height > 500;
  }).map((e) => ({ cls: (e.className || "").toString().slice(0, 40), pos: getComputedStyle(e).position, rect: e.getBoundingClientRect().toJSON(), pe: getComputedStyle(e).pointerEvents, ta: getComputedStyle(e).touchAction, z: getComputedStyle(e).zIndex }));
  return { chain, layers, bodyOverflow: getComputedStyle(document.body).overflow, htmlOverflow: getComputedStyle(document.documentElement).overflow };
});
console.log(JSON.stringify(out, null, 1));
await b.close();
