import { useState, type PointerEvent } from "react";
import { Slider } from "../components/Slider";
import { clamp, formatNum } from "../math";
import type { VisualProps } from "../types";
import { useReport } from "../useReport";

const X_MIN = -0.4;
const X_MAX = 3.4;
const VERTEX = 1.4;

function f(x: number): number {
  return 0.18 * (x - VERTEX) ** 2 + 0.15;
}

function slope(x: number): number {
  return 0.36 * (x - VERTEX);
}

function X(x: number): number {
  return 36 + ((x - X_MIN) / (X_MAX - X_MIN)) * 300;
}

function Y(y: number): number {
  return 196 - (y / 1.05) * 168;
}

export function SlopeCurve({ onChange }: VisualProps) {
  const [x, setX] = useState(0.1);
  const y = f(x);
  const m = slope(x);
  const ready = Math.abs(m) <= 0.04;
  const hint = ready
    ? "La pendiente vale casi cero: la curva está en el fondo. Comprobá."
    : `Pendiente ${formatNum(m)}. ${m < 0 ? "La curva baja hacia la derecha." : "La curva sube hacia la derecha."} Buscá el cero.`;

  useReport(onChange, ready, hint);

  const samples = Array.from({ length: 49 }, (_, index) => {
    const sampleX = X_MIN + (index / 48) * (X_MAX - X_MIN);
    return `${X(sampleX)},${Y(f(sampleX))}`;
  }).join(" ");

  const run = 0.55;
  const x1 = clamp(x - run, X_MIN, X_MAX);
  const x2 = clamp(x + run, X_MIN, X_MAX);

  function placeFromPointer(event: PointerEvent<SVGSVGElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - bounds.left) / bounds.width) * 360;
    const next = X_MIN + ((px - 36) / 300) * (X_MAX - X_MIN);
    setX(Math.round(clamp(next, X_MIN, X_MAX) * 20) / 20);
  }

  return (
    <div className="visual">
      <svg
        className="plot"
        viewBox="0 0 360 220"
        role="img"
        aria-label="Curva con un punto y su recta tangente"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          placeFromPointer(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) placeFromPointer(event);
        }}
      >
        <line className="axis" x1="36" y1={Y(0)} x2="336" y2={Y(0)} />
        <polyline className="curve" points={samples} />
        <line className="tangent" x1={X(x1)} y1={Y(y + m * (x1 - x))} x2={X(x2)} y2={Y(y + m * (x2 - x))} />
        <circle className="handle" cx={X(x)} cy={Y(y)} r="8" />
      </svg>
      <p className={`slope-read ${m < -0.04 ? "down" : ready ? "flat" : "up"}`}>
        Pendiente: {formatNum(m)}
      </p>
      <Slider
        label="Posición en la curva"
        min={X_MIN}
        max={X_MAX}
        step={0.05}
        value={x}
        valueText={`x = ${formatNum(x, 2)}`}
        onChange={(value) => setX(clamp(value, X_MIN, X_MAX))}
      />
    </div>
  );
}
