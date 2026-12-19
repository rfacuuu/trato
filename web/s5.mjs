import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
async function test(url, label) {
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 3000));
  const start = await p.evaluate(() => ({ y: scrollY, docH: document.documentElement.scrollHeight, innerH: innerHeight }));
  const client = await p.createCDPSession();
  await client.send("Input.synthesizeScrollGesture", { x: 195, y: 500, yDistance: -300, speed: 800, gestureSourceType: "touch" });
  await new Promise((r) => setTimeout(r, 700));
  const after = await p.evaluate(() => scrollY);
  console.log(label, JSON.stringify({ start, after }));
  await p.close();
}
await test("https://rfacuuu.github.io/trato/app/", "inicio");
await test("https://rfacuuu.github.io/trato/app/proyectos/", "proyectos");
await test("https://rfacuuu.github.io/trato/app/?tab=agente", "agente");
await b.close();
