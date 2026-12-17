import type { NextConfig } from "next";

// The site is served as static files from GitHub Pages at /trato/app, so there is no server at all:
// the screens come pre-generated from src/lib/screens.json and the chain is read from the browser.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    turbopackMinify: false,
  },
};

export default nextConfig;
