import fs from "fs";
fs.mkdirSync("/tmp/tt2/brand", { recursive: true });
for (const f of ["trato-lockup.svg", "trato-lockup-claro.svg"]) fs.copyFileSync("public/brand/" + f, "/tmp/tt2/brand/" + f);
const html = `<!doctype html><meta charset=utf-8><style>
body{margin:0;font-family:system-ui;background:#f5f5f7}
.row{padding:14px 14px;display:flex;align-items:center;gap:14px;border-bottom:1px solid #e6e6ea}
.topbar{display:flex;align-items:center;padding:16px 6px 6px}
img{height:22px;display:block}
p{font:11px monospace;margin:0;color:#666}
.v{background:linear-gradient(160deg,#6f5ad0,#7f6ae0);color:#fff}
</style>
<div class="row"><div class="topbar"><img src="brand/trato-lockup-claro.svg"></div><p>variante clara (blancos → #101114)</p></div>
<div class="row"><div class="topbar"><img src="brand/trato-lockup.svg"></div><p>archivo de Facu tal cual, sobre el fondo real</p></div>
<div class="row v"><div class="topbar"><img src="brand/trato-lockup.svg"></div><p>archivo de Facu sobre violeta</p></div>
<div class="row"><div class="topbar"><img src="brand/trato-lockup-claro.svg" style="height:30px"></div><p>variante clara a 30px</p></div>`;
fs.writeFileSync("/tmp/tt2/index.html", html);
const puppeteer = (await import("puppeteer-core")).default;
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 520, height: 320, deviceScaleFactor: 3 });
await p.goto("file:///tmp/tt2/index.html", { waitUntil: "load" });
await p.screenshot({ path: "/tmp/lockup-compare.png" });
await b.close(); console.log("ok");
