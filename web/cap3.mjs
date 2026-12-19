import puppeteer from "puppeteer-core";
const U = "https://rfacuuu.github.io/trato/app/?tab=agente";
const EMPTY = JSON.stringify({ proyectos: [], historial: [], rechazo: null, entregaPagada: false, evidencia: null });
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
async function shot(w, h, path, empty) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
  await p.goto(U, { waitUntil: "domcontentloaded" });
  if (empty) { await p.evaluate((v) => localStorage.setItem("trato.demo.v3", v), EMPTY); await p.reload({ waitUntil: "domcontentloaded" }); }
  await new Promise((r) => setTimeout(r, 3500));
  await p.screenshot({ path });
  await p.close();
}
await shot(1440, 900, "/tmp/d-ag-vacio.png", true);
await shot(390, 844, "/tmp/m-ag-vacio.png", true);
await b.close(); console.log("ok");
