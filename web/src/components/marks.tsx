"use client";

/** Logo marks. Official files, unmodified: Stellar and USDC come from their own brand kits. */

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return `${base}${path}`;
}

export function StellarMark({ size = 20 }: { size?: number }) {
  return <img className="mark" src={asset("/brand/stellar.svg")} width={size} height={size} alt="Stellar" />;
}

export function UsdcMark({ size = 20 }: { size?: number }) {
  return <img className="mark" src={asset("/brand/usdc.svg")} width={size} height={size} alt="USDC" />;
}

export function GithubMark({ size = 20 }: { size?: number }) {
  return <img className="mark" src={asset("/brand/github.svg")} width={size} height={size} alt="GitHub" />;
}
