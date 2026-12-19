import puppeteer from "puppeteer-core";
const base = process.argv[2] || "http://127.0.0.1:4400/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await p.goto(base, { waitUntil: "networkidle0" });
// frame del conteo
await new Promise((r) => setTimeout(r, 120));
await p.screenshot({ path: "/tmp/inicio-medio.png" });
await new Promise((r) => setTimeout(r, 1600));
await p.screenshot({ path: "/tmp/inicio-final.png" });
// agente con proyectos
await p.evaluate(() => { const t = [...document.querySelectorAll("button")].find((x) => x.textContent.trim() === "Agente"); t && t.click(); });
await new Promise((r) => setTimeout(r, 900));
await p.screenshot({ path: "/tmp/agente-con.png" });
// agente vacío
await p.evaluate(() => localStorage.setItem("trato.demo.v3", JSON.stringify({ proyectos: [], historial: [], rechazo: null, entregaPagada: false, evidencia: null })));
await p.reload({ waitUntil: "networkidle0" });
await p.evaluate(() => { const t = [...document.querySelectorAll("button")].find((x) => x.textContent.trim() === "Agente"); t && t.click(); });
await new Promise((r) => setTimeout(r, 900));
await p.screenshot({ path: "/tmp/agente-vacio.png" });
// mobile agente vacío
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.reload({ waitUntil: "networkidle0" });
await p.evaluate(() => { const t = [...document.querySelectorAll("button")].find((x) => x.textContent.trim() === "Agente"); t && t.click(); });
await new Promise((r) => setTimeout(r, 900));
await p.screenshot({ path: "/tmp/agente-vacio-mobile.png" });
await b.close();
console.log("ok");
