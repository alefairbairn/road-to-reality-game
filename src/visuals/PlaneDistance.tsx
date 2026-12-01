import { useState, type PointerEvent } from "react";
import { Slider } from "../components/Slider";
import { clamp, formatNum, snapTenth } from "../math";
import type { VisualProps } from "../types";
import { useReport } from "../useReport";

const LEFT = 36;
const TOP = 36;
const SIZE = 288;
const SPAN = 12;

function toX(x: number): number {
  return LEFT + ((x + 6) / SPAN) * SIZE;
}

function toY(y: number): number {
  return TOP + ((6 - y) / SPAN) * SIZE;
}

export function PlaneDistance({ onChange }: VisualProps) {
  const [point, setPoint] = useState({ x: 1, y: 1 });
  const distance = Math.hypot(point.x, point.y);
  const onCircle = Math.abs(distance - 5) <= 0.12;
  const offAxis = Math.min(Math.abs(point.x), Math.abs(point.y)) >= 0.8;
  const ready = onCircle && offAxis;

  let hint = `Distancia actual: ${formatNum(distance)}. El círculo punteado está en 5.`;
  if (onCircle && !offAxis) {
    hint = "Estás sobre el círculo, pero muy pegado a un eje. Corré el punto en las dos direcciones para ver el triángulo.";
  } else if (ready) {
    hint = `Distancia ${formatNum(distance)}. El triángulo se ve y el punto está en el círculo. Ya podés comprobar.`;
  }

  useReport(onChange, ready, hint);

  function place(x: number, y: number) {
    setPoint({ x: snapTenth(clamp(x, -6, 6)), y: snapTenth(clamp(y, -6, 6)) });
  }

  function fromEvent(event: PointerEvent<SVGSVGElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - bounds.left) / bounds.width) * 360;
    const py = ((event.clientY - bounds.top) / bounds.height) * 360;
    const x = ((px - LEFT) / SIZE) * SPAN - 6;
    const y = 6 - ((py - TOP) / SIZE) * SPAN;
    place(x, y);
  }

  const x2 = point.x * point.x;
  const y2 = point.y * point.y;

  return (
    <div className="visual">
      <svg
        className="plot"
        viewBox="0 0 360 360"
        role="img"
        aria-label="Plano con un punto que se puede arrastrar. También hay deslizadores."
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          fromEvent(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) fromEvent(event);
        }}
      >
        {Array.from({ length: 13 }, (_, index) => {
          const value = index - 6;
          const major = value % 2 === 0;
          return (
            <g key={value} className={major ? "grid major" : "grid"}>
              <line x1={toX(value)} y1={TOP} x2={toX(value)} y2={TOP + SIZE} />
              <line x1={LEFT} y1={toY(value)} x2={LEFT + SIZE} y2={toY(value)} />
            </g>
          );
        })}
        <circle className="target-ring" cx={toX(0)} cy={toY(0)} r={(5 / SPAN) * SIZE} />
        <line className="axis" x1={LEFT} y1={toY(0)} x2={LEFT + SIZE} y2={toY(0)} />
        <line className="axis" x1={toX(0)} y1={TOP} x2={toX(0)} y2={TOP + SIZE} />
        <path
          className="legs"
          d={`M ${toX(0)} ${toY(0)} L ${toX(point.x)} ${toY(0)} L ${toX(point.x)} ${toY(point.y)}`}
        />
        <line className="hyp" x1={toX(0)} y1={toY(0)} x2={toX(point.x)} y2={toY(point.y)} />
        <circle className="handle" cx={toX(point.x)} cy={toY(point.y)} r="9" />
        <text className="axis-label" x={LEFT + SIZE - 8} y={toY(0) - 8} textAnchor="end">
          x
        </text>
        <text className="axis-label" x={toX(0) + 8} y={TOP + 14}>
          y
        </text>
      </svg>
      <div className="readout">
        <span>x² = {formatNum(x2)}</span>
        <span>y² = {formatNum(y2)}</span>
        <span>√(x² + y²) = {formatNum(distance)}</span>
      </div>
      <div className="slider-stack">
        <Slider
          label="Horizontal"
          min={-6}
          max={6}
          step={0.1}
          value={point.x}
          valueText={formatNum(point.x, 1)}
          onChange={(x) => place(x, point.y)}
        />
        <Slider
          label="Vertical"
          min={-6}
          max={6}
          step={0.1}
          value={point.y}
          valueText={formatNum(point.y, 1)}
          onChange={(y) => place(point.x, y)}
        />
      </div>
    </div>
  );
}
