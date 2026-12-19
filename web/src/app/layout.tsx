import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trato — deals that draw their own screen",
  description:
    "Describe the deal in words. OpenUI turns it into the screen: price, split, terms and the exact Stellar call that puts it on chain.",
};

// The fonts live in /public/fonts. Under a base path (GitHub Pages) the URL needs that prefix,
// so the @font-face rules are written here instead of in globals.css.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const buildId = process.env.NEXT_PUBLIC_BUILD_ID ?? "dev";

const fonts = `
@font-face {
  font-family: "Figtree";
  src: url("${base}/fonts/Figtree.woff2") format("woff2");
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
}
`;

const versionCheck = `
(function () {
  var BUILD = "__BUILD__";
  var VURL = "__BASE__/version.json";
  try {
    var here = new URL(location.href);
    if (here.searchParams.get("v") === BUILD) {
      here.searchParams.delete("v");
      history.replaceState(null, "", here.pathname + here.search + here.hash);
    }
  } catch (e) {}
  // No recargamos si el usuario está escribiendo o tiene una hoja abierta: esperamos al próximo chequeo.
  function ocupado() {
    var el = document.activeElement;
    if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return true;
    return !!document.querySelector(".sheet, .sheet-backdrop, .backdrop");
  }
  function check() {
    fetch(VURL + "?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.build || d.build === BUILD) return;
        if (ocupado()) return;
        var last = 0;
        try { last = Number(sessionStorage.getItem("trato-reload")) || 0; } catch (e) {}
        if (Date.now() - last < 5000) return;
        try { sessionStorage.setItem("trato-reload", String(Date.now())); } catch (e) {}
        // El parámetro t hace que Pages no pueda servir el HTML cacheado: sin él, el reload
        // devolvía el mismo HTML viejo y la pestaña quedaba en el build anterior.
        var next = new URL(location.href);
        next.searchParams.set("v", d.build);
        next.searchParams.set("t", String(Date.now()));
        location.replace(next.toString());
      })
      .catch(function () {});
  }
  check();
  setInterval(check, 60000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
  window.addEventListener("focus", check);
  window.addEventListener("pageshow", function (e) { if (e.persisted) check(); });
})();
`.replace("__BUILD__", buildId).replace("__BASE__", base);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-build={buildId}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: fonts }} />
        <script
          // Si el version.json publicado no coincide con el build que está corriendo, recarga
          // con un parámetro que saltea el cache de Pages y limpia la URL después.
          dangerouslySetInnerHTML={{ __html: versionCheck }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
