import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4405/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const screens = [["inicio", B], ["enviar", B + "?tab=enviar"], ["recibir", B + "?tab=recibir"], ["agente", B + "?tab=agente"], ["proyectos", B + "proyectos/"]];
for (const [name, url] of screens) {
  for (const [w, h, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
    const p = await b.newPage();
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
    await p.goto(url, { waitUntil: "domcontentloaded" });
    await new Promise((r) => setTimeout(r, 2600));
    await p.screenshot({ path: `/tmp/g-${name}-${tag}.png` });
    if (tag === "m") {
      const info = await p.evaluate(() => {
        const tb = document.querySelector(".topbar");
        const brand = document.querySelector(".brand .trato-lockup");
        const av = document.querySelector(".avatar");
        const first = document.querySelector(".main")?.firstElementChild;
        const r = (el) => el ? { top: +el.getBoundingClientRect().top.toFixed(0), left: +el.getBoundingClientRect().left.toFixed(0), w: +el.getBoundingClientRect().width.toFixed(0), h: +el.getBoundingClientRect().height.toFixed(0) } : null;
        return { topbar: r(tb), brand: r(brand), avatar: r(av), first: first ? { cls: first.className.toString().slice(0, 20), ...r(first) } : null };
      });
      console.log(name, JSON.stringify(info));
    }
    await p.close();
  }
}
await b.close();
