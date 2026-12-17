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

const fonts = `
@font-face {
  font-family: "Figtree";
  src: url("${base}/fonts/Figtree.woff2") format("woff2");
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: fonts }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
