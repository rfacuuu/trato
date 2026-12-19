import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
async function drag(url, label) {
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2800));
  const client = await p.createCDPSession();
  const x = 195, y0 = 600;
  await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: y0 }] });
  for (let i = 1; i <= 12; i++) {
    await client.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y0 - i * 30 }] });
    await new Promise((r) => setTimeout(r, 16));
  }
  await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await new Promise((r) => setTimeout(r, 600));
  const y = await p.evaluate(() => ({ y: scrollY, docH: document.documentElement.scrollHeight, innerH: innerHeight }));
  console.log(label, JSON.stringify(y));
  await p.close();
}
await drag("https://rfacuuu.github.io/trato/app/", "inicio");
await drag("https://rfacuuu.github.io/trato/app/proyectos/", "proyectos");
await drag("https://rfacuuu.github.io/trato/app/?tab=agente", "agente");
await b.close();
