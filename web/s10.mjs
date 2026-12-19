import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4411/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const screens = [["inicio", B], ["enviar", B + "?tab=enviar"], ["recibir", B + "?tab=recibir"], ["agente", B + "?tab=agente"], ["proyectos", B + "proyectos/"], ["admin-proyecto", B + "proyectos/?pantalla=admin-proyecto"]];
for (const [name, url] of screens) {
  for (const [w, h, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
    const p = await b.newPage();
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
    await p.goto(url, { waitUntil: "domcontentloaded" });
    await new Promise((r) => setTimeout(r, 2400));
    await p.screenshot({ path: `/tmp/k-${name}-${tag}.png` });
    if (tag === "m" && (name === "inicio" || name === "enviar")) {
      const m = await p.evaluate(() => {
        const hero = document.querySelector(".hero");
        const head = document.querySelector(".grad-top");
        const el = hero || head;
        const r = el.getBoundingClientRect();
        return { which: hero ? "hero" : "grad-top", h: +r.height.toFixed(1), bg: getComputedStyle(el).backgroundImage.length };
      });
      console.log(name, JSON.stringify(m));
    }
    await p.close();
  }
}
await b.close();
