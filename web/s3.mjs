import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [w, h, tag] of [[390, 844, "mobile"], [1440, 900, "desktop"]]) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 500, hasTouch: w < 500 });
  await p.goto("https://rfacuuu.github.io/trato/app/proyectos/", { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 3000));
  const start = await p.evaluate(() => ({ y: scrollY, docH: document.documentElement.scrollHeight, innerH: innerHeight }));
  const client = await p.createCDPSession();
  await client.send("Input.synthesizeScrollGesture", { x: Math.round(w / 2), y: Math.round(h / 2), yDistance: -400, speed: 800, gestureSourceType: "touch" });
  await new Promise((r) => setTimeout(r, 700));
  const after1 = await p.evaluate(() => scrollY);
  await client.send("Input.synthesizeScrollGesture", { x: Math.round(w / 2), y: Math.round(h / 2), yDistance: -400, speed: 800, gestureSourceType: "touch" });
  await new Promise((r) => setTimeout(r, 700));
  const after2 = await p.evaluate(() => scrollY);
  console.log(tag, JSON.stringify({ start, after1, after2 }));
  await p.close();
}
await b.close();
