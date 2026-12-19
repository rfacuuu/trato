import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4409/trato/app/";
const urls = [["inicio", B], ["enviar", B + "?tab=enviar"], ["recibir", B + "?tab=recibir"], ["agente", B + "?tab=agente"], ["proyectos", B + "proyectos/"], ["admin-proyecto", B + "proyectos/?pantalla=admin-proyecto"], ["cerrar", B + "proyectos/?pantalla=cerrar"]];
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [name, url] of urls) {
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const p = await b.newPage();
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    await p.goto(url, { waitUntil: "domcontentloaded" });
    await new Promise((r) => setTimeout(r, 2400));
    const out = await p.evaluate(() => {
      window.scrollTo(0, 999999);
      const tab = document.querySelector(".tabbar");
      const tabTop = tab ? tab.getBoundingClientRect().top : null;
      // último elemento visible con contenido dentro de .main
      const nodes = [...document.querySelectorAll(".main *")].filter((e) => e.getBoundingClientRect().height > 8 && (e.textContent || "").trim());
      const last = nodes[nodes.length - 1];
      const r = last ? last.getBoundingClientRect() : null;
      return {
        maxScroll: document.documentElement.scrollHeight - innerHeight,
        scrolledTo: scrollY,
        tabTop: tabTop === null ? null : +tabTop.toFixed(0),
        lastCls: last ? last.className.toString().slice(0, 26) : null,
        lastText: last ? (last.textContent || "").trim().slice(0, 24) : null,
        lastBottom: r ? +r.bottom.toFixed(0) : null,
        clearance: r && tabTop !== null ? +(tabTop - r.bottom).toFixed(0) : null,
      };
    });
    console.log(name, w, JSON.stringify(out));
    await p.close();
  }
}
await b.close();
