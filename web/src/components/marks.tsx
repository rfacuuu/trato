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

/** Enviar: la plata sale y se abre en dos, una parte para cada uno. */
export function EnviarIcon({ size = 23 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.6 12h5.6" />
      <path d="M9.2 12L14.4 7h2.2" />
      <path d="M14.4 4.4l2.6 2.6-2.6 2.6" />
      <path d="M9.2 12l5.2 5h2.2" />
      <path d="M14.4 14.4l2.6 2.6-2.6 2.6" />
    </svg>
  );
}

/** Recibir: la plata entra y queda guardada. */
export function RecibirIcon({ size = 23 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3.6v8.6" />
      <path d="M8.4 8.8L12 12.4l3.6-3.6" />
      <path d="M4.8 13.4v3.6a2.2 2.2 0 0 0 2.2 2.2h10a2.2 2.2 0 0 0 2.2-2.2v-3.6" />
    </svg>
  );
}
