"use client";

/**
 * LatticeLoader: la grilla que late mientras el agente piensa.
 * La API es la que pidió Facu; el componente es autónomo (estilos propios, sin depender del shell).
 */

import { useEffect, useRef, useState } from "react";

export type LatticeStatus = "working" | "done" | "error";
export type LatticePattern = "orbit" | "rows" | "diagonal" | "wave";

export type LatticeLoaderProps = {
  status?: LatticeStatus;
  label?: string;
  doneLabel?: string;
  errorLabel?: string;
  pattern?: LatticePattern;
  grid?: number;
  shape?: "square" | "circle";
  doneColor?: string;
  errorColor?: string;
  cellSize?: number;
  gap?: number;
  fontSize?: number;
  step?: number;
  idleOpacity?: number;
  glow?: boolean;
  glowColor?: string;
  showTimer?: boolean;
  /** Momento (ms) en que arrancó el trabajo, para que el contador no se reinicie. */
  since?: number;
  color?: string;
};

function rgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const n = parseInt(full, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Orden de encendido de las celdas según el patrón. */
function order(pattern: LatticePattern, grid: number) {
  const cells = Array.from({ length: grid * grid }, (_, i) => i);
  const mid = (grid - 1) / 2;
  if (pattern === "rows") return cells;
  if (pattern === "diagonal") {
    return cells.sort((a, b) => {
      const ra = Math.floor(a / grid) + (a % grid);
      const rb = Math.floor(b / grid) + (b % grid);
      return ra - rb || a - b;
    });
  }
  if (pattern === "wave") {
    return cells.sort((a, b) => {
      const ca = Math.floor(a / grid);
      const cb = Math.floor(b / grid);
      return Math.abs(ca - mid) - Math.abs(cb - mid) || a - b;
    });
  }
  // orbit: anillos desde afuera hacia adentro, en sentido horario
  return cells.sort((a, b) => {
    const ax = a % grid;
    const ay = Math.floor(a / grid);
    const bx = b % grid;
    const by = Math.floor(b / grid);
    const ringA = Math.max(Math.abs(ax - mid), Math.abs(ay - mid));
    const ringB = Math.max(Math.abs(bx - mid), Math.abs(by - mid));
    if (ringA !== ringB) return ringB - ringA;
    const angA = Math.atan2(ay - mid, ax - mid);
    const angB = Math.atan2(by - mid, bx - mid);
    return angA - angB;
  });
}

export default function LatticeLoader({
  status = "working",
  label = "Thinking",
  doneLabel = "Done in",
  errorLabel = "Failed after",
  pattern = "orbit",
  grid = 3,
  shape = "square",
  doneColor = "#22c55e",
  errorColor = "#ef4444",
  cellSize = 4,
  gap = 1,
  fontSize = 15,
  step = 135,
  idleOpacity = 0.15,
  glow = false,
  glowColor = "",
  showTimer = true,
  since,
  color = "#a855f7",
}: LatticeLoaderProps) {
  const [tick, setTick] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  // `since` es cuándo arrancó el turno: si el loader se vuelve a montar a mitad de camino, el
  // contador sigue desde el principio real en vez de arrancar de cero ("Listo en 0.0s").
  const startedAt = useRef<number>(since ?? Date.now());
  const frozen = useRef<number | null>(null);

  useEffect(() => {
    if (status === "working") {
      if (frozen.current !== null) {
        frozen.current = null;
        startedAt.current = Date.now() - elapsed * 1000;
      }
      const spin = window.setInterval(() => setTick((t) => t + 1), Math.max(step, 40));
      const clock = window.setInterval(() => setElapsed((Date.now() - startedAt.current) / 1000), 100);
      return () => {
        window.clearInterval(spin);
        window.clearInterval(clock);
      };
    }
    if (frozen.current === null) frozen.current = (Date.now() - startedAt.current) / 1000;
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, step]);

  const active = status === "working" ? tick % (grid * grid) : -1;
  const lit = status === "done" ? doneColor : status === "error" ? errorColor : color;
  // En castellano el decimal va con coma y la unidad separada: "0,8 s".
  const seconds = (status === "working" ? elapsed : frozen.current ?? elapsed).toFixed(1).replace(".", ",");

  const cells = order(pattern, grid);
  const radius = shape === "circle" ? "50%" : Math.max(1, Math.round(cellSize / 4));

  const suffix = showTimer ? ` ${seconds} s` : "";
  const text =
    status === "done" ? doneLabel + suffix : status === "error" ? errorLabel + suffix : label + suffix;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "inherit" }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${grid}, ${cellSize}px)`,
          gap,
        }}
      >
        {Array.from({ length: grid * grid }, (_, i) => {
          const isActive = status === "working" && cells[active] === i;
          const bg =
            status === "working"
              ? isActive
                ? lit
                : rgba(color, idleOpacity)
              : rgba(lit, idleOpacity);
          return (
            <span
              key={i}
              style={{
                width: cellSize,
                height: cellSize,
                borderRadius: radius,
                background: bg,
                boxShadow: glow && (isActive || status !== "working") ? `0 0 ${cellSize * 2}px ${glowColor || lit}` : "none",
                transition: `background ${Math.min(step, 200)}ms ease`,
              }}
            />
          );
        })}
      </div>
      <span
        style={{
          fontSize,
          fontWeight: 550,
          letterSpacing: "-0.01em",
          color: status === "error" ? errorColor : status === "done" ? doneColor : lit,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {text}
      </span>
    </div>
  );
}
