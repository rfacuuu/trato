import puppeteer from "puppeteer-core";
const B = "http://127.0.0.1:4407/trato/app/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [w, h, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
  await p.goto(B + "proyectos/?pantalla=admin-proyecto", { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 2600));
  await p.screenshot({ path: `/tmp/h-adminproy-${tag}.png` });
  if (tag === "m") {
    const m = await p.evaluate(() => {
      const st = document.querySelector(".proy .stack");
      const card = document.querySelector(".proy .hero + .card");
      const hero = document.querySelector(".proy .hero");
      const r = (el) => el ? { top: +el.getBoundingClientRect().top.toFixed(1), bottom: +el.getBoundingClientRect().bottom.toFixed(1) } : null;
      return { stack: r(st), hero: r(hero), card: r(card), gap: (card && st) ? +(card.getBoundingClientRect().top - st.getBoundingClientRect().bottom).toFixed(1) : null };
    });
    console.log(JSON.stringify(m));
  }
  await p.close();
}
await b.close();
