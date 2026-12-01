import { useState } from "react";
import { Slider } from "../components/Slider";
import { formatNum } from "../math";
import type { VisualProps } from "../types";
import { useReport } from "../useReport";

const A = 0.22;
const B = 1.05;
const EXACT = A + (B * 2) / 3;

function curve(x: number): number {
  return A + B * 4 * x * (1 - x);
}

function estimate(count: number): number {
  const width = 1 / count;
  let sum = 0;
  for (let index = 0; index < count; index += 1) {
    sum += curve((index + 0.5) * width) * width;
  }
  return sum;
}

function X(x: number): number {
  return 42 + x * 286;
}

function Y(y: number): number {
  return 196 - (y / 1.45) * 164;
}

export function AreaRects({ onChange }: VisualProps) {
  const [count, setCount] = useState(1);
  const approx = estimate(count);
  const error = Math.abs(approx - EXACT);
  const ready = count >= 6;
  const hint = ready
    ? `Con ${count} rectángulos la diferencia es ${formatNum(error, 3)}. Ya podés comprobar.`
    : `Con ${count} rectángulo${count === 1 ? "" : "s"} la diferencia es ${formatNum(error, 3)}. Subí hasta 6 o más.`;

  useReport(onChange, ready, hint);

  const curvePoints = Array.from({ length: 41 }, (_, index) => {
    const x = index / 40;
    return `${X(x)},${Y(curve(x))}`;
  }).join(" ");

  return (
    <div className="visual">
      <svg className="plot" viewBox="0 0 360 220" role="img" aria-label="Curva cubierta por rectángulos">
        <line className="axis" x1="42" y1={Y(0)} x2="328" y2={Y(0)} />
        {Array.from({ length: count }, (_, index) => {
          const width = 1 / count;
          const height = curve((index + 0.5) * width);
          const x = X(index * width);
          const y = Y(height);
          return (
            <rect
              key={index}
              className="rect"
              x={x}
              y={y}
              width={Math.max(0, X((index + 1) * width) - x - 1)}
              height={Math.max(0, Y(0) - y)}
            />
          );
        })}
        <polyline className="curve" points={curvePoints} />
      </svg>
      <div className="readout">
        <span>Estimación {formatNum(approx, 3)}</span>
        <span>Área fina {formatNum(EXACT, 3)}</span>
        <span>Diferencia {formatNum(error, 3)}</span>
      </div>
      <Slider
        label="Cantidad de rectángulos"
        min={1}
        max={12}
        step={1}
        value={count}
        valueText={String(count)}
        onChange={(value) => setCount(value)}
      />
    </div>
  );
}
