"use client";

/** Logo marks. Official files, unmodified: Stellar and USDC come from their own brand kits. */

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return `${base}${path}`;
}

/** El lockup oficial de Trato en negativo pleno: el vector de Facu con todo en blanco,
 *  símbolo y palabra, para que se lea entero sobre el gradiente. */
export function TratoLockup({ height = 19 }: { height?: number }) {
  return (
    <img
      className="mark trato-lockup"
      src={asset("/brand/trato-lockup-blanco.svg")}
      height={height}
      alt="Trato"
    />
  );
}

/** El símbolo de Trato, el vector salido del sketch (violeta de la app adentro). */
export function TratoMark({ size = 20 }: { size?: number }) {
  return <img className="mark trato-mark" src={asset("/brand/trato-simbolo.svg")} width={size} height={size} alt="" />;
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
