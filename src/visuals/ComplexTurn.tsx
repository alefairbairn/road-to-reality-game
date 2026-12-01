import { useState } from "react";
import type { VisualProps } from "../types";
import { useReport } from "../useReport";

const NAMES = ["1", "i", "−1", "−i"] as const;
const COORDS = [
  { re: 1, im: 0 },
  { re: 0, im: 1 },
  { re: -1, im: 0 },
  { re: 0, im: -1 },
] as const;

function toPx(re: number, im: number) {
  return { x: 160 + re * 78, y: 160 - im * 78 };
}

export function ComplexTurn({ onChange }: VisualProps) {
  const [turns, setTurns] = useState(0);
  const mod = turns % 4;
  const name = NAMES[mod];
  const ready = turns >= 2 && mod === 2;
  const here = toPx(COORDS[mod].re, COORDS[mod].im);

  let story = "Empezás en 1, a la derecha.";
  if (turns === 1) story = "1 × i = i";
  else if (turns === 2) story = "1 × i × i = −1";
  else if (turns > 2) story = `Diste ${turns} cuartos de vuelta. Ahora la flecha está en ${name}.`;

  const hint = ready
    ? "La flecha llegó a −1. Dos cuartos de vuelta alcanzan. Comprobá."
    : `${story} Seguí hasta el −1.`;

  useReport(onChange, ready, hint);

  return (
    <div className="visual">
      <svg className="plot" viewBox="0 0 320 320" role="img" aria-label="Plano complejo con una flecha que gira al multiplicar por i">
        <line className="axis" x1="36" y1="160" x2="284" y2="160" />
        <line className="axis" x1="160" y1="36" x2="160" y2="284" />
        <text className="axis-label" x="268" y="152">
          real
        </text>
        <text className="axis-label" x="168" y="48">
          imag
        </text>
        {COORDS.map((coord, index) => {
          const point = toPx(coord.re, coord.im);
          return (
            <g key={NAMES[index]} className={index === mod ? "ghost on" : "ghost"}>
              <circle cx={point.x} cy={point.y} r="5" />
              <text x={point.x + (coord.re < 0 ? -12 : 12)} y={point.y - 10} textAnchor={coord.re < 0 ? "end" : "start"}>
                {NAMES[index]}
              </text>
            </g>
          );
        })}
        <line className="arrow" x1="160" y1="160" x2={here.x} y2={here.y} />
        <circle className="handle" cx={here.x} cy={here.y} r="8" />
      </svg>
      <p className="equation">{story}</p>
      <div className="action-row">
        <button type="button" onClick={() => setTurns((value) => value + 1)}>
          × i, un cuarto de vuelta
        </button>
        <button type="button" className="ghost" onClick={() => setTurns(0)} disabled={turns === 0}>
          Volver a 1
        </button>
      </div>
    </div>
  );
}
