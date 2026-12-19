import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4404/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
async function shot(w, h, path, url) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2500));
  await p.screenshot({ path });
  const m = await p.evaluate(() => {
    const img = document.querySelector(".brand .trato-lockup");
    if (!img) return null;
    const r = img.getBoundingClientRect();
    return { w: +r.width.toFixed(1), h: +r.height.toFixed(1), top: +r.top.toFixed(1), left: +r.left.toFixed(1), complete: img.complete, nw: img.naturalWidth };
  });
  console.log(path, JSON.stringify(m));
  await p.close();
}
await shot(1440, 900, "/tmp/n-ag-desktop.png", B + "?tab=agente");
await shot(390, 844, "/tmp/n-ag-mobile.png", B + "?tab=agente");
await shot(1440, 900, "/tmp/n-ag-header.png", B + "?tab=agente");
await b.close();
