"use client";

/**
 * El orbe del "pensando": tres formas que giran despacio adentro de una lente.
 * Toda la geometría está pensada sobre una base de 28 px y se escala con --orb-k = size / 28.
 */

const TAREA: Record<string, string> = { B5: "Pensando", B1: "Pensando" };

export default function Orb({
  variant = "B5",
  size = 20,
  label,
  pill = false,
  className = "",
  style,
}: {
  variant?: string;
  size?: number;
  label?: string;
  pill?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const texto = label ?? `${TAREA[variant] ?? TAREA.B5}…`;
  const k = size / 28;

  return (
    <span
      className={`orb${pill ? " orb-pill" : ""}${className ? " " + className : ""}`}
      style={{ "--orb-k": k, ...style } as React.CSSProperties}
    >
      <span
        className="orb-lens"
        data-variant={variant}
        aria-hidden={pill ? true : undefined}
        role={pill ? undefined : "img"}
        aria-label={pill ? undefined : texto}
      >
        <span className="orb-shape orb-shapeA" />
        <span className="orb-shape orb-shapeB" />
        <span className="orb-shape orb-shapeC" />
        {variant === "B1" ? <span className="orb-shape orb-shapeD" /> : null}
      </span>
      <span className="orb-label">{texto}</span>
    </span>
  );
}
