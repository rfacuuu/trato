import puppeteer from "puppeteer-core";
const html = `<!doctype html><meta charset=utf-8><style>
body{margin:0;font-family:system-ui}
.row{padding:18px 20px;display:flex;align-items:center;gap:16px}
.w{background:#fff}.g{background:#f6f5f8}
.v{background:linear-gradient(160deg,#6f5ad0,#7f6ae0)}
img{height:26px;display:block}
p{font:12px monospace;margin:0}
</style>
<div class="row v"><img src="brand/trato-lockup.svg"><p>violeta (hero)</p></div>
<div class="row w"><img src="brand/trato-lockup.svg"><p>blanco (topbar)</p></div>
<div class="row g"><img src="brand/trato-lockup.svg"><p>gris pagina</p></div>
<div class="row w"><img src="brand/trato-lockup.svg" style="height:44px"><p>44px</p></div>`;
import fs from "fs";
fs.writeFileSync("/tmp/t.html", html);
fs.mkdirSync("/tmp/tt/brand", { recursive: true });
fs.copyFileSync("public/brand/trato-lockup.svg", "/tmp/tt/brand/trato-lockup.svg");
fs.writeFileSync("/tmp/tt/index.html", html);
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 560, height: 340, deviceScaleFactor: 2 });
await p.goto("file:///tmp/tt/index.html", { waitUntil: "load" });
await p.screenshot({ path: "/tmp/lockup-test.png" });
await b.close(); console.log("ok");
