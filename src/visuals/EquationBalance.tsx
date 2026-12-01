import { useState } from "react";
import { Slider } from "../components/Slider";
import { clamp, formatNum } from "../math";
import type { VisualProps } from "../types";
import { useReport } from "../useReport";

export function EquationBalance({ onChange }: VisualProps) {
  const [x, setX] = useState(1);
  const left = 2 * x + 1;
  const diff = left - 9;
  const ready = Math.abs(diff) <= 0.05;
  const angle = clamp(diff / 8, -1, 1) * 12;
  const radians = (angle * Math.PI) / 180;
  const leftEnd = { x: 180 - Math.cos(radians) * 130, y: 118 + Math.sin(radians) * 130 };
  const rightEnd = { x: 180 + Math.cos(radians) * 130, y: 118 - Math.sin(radians) * 130 };

  const hint = ready
    ? `Los dos lados valen ${formatNum(left, 1)}. La barra quedó derecha. Comprobá.`
    : `Izquierda ${formatNum(left, 1)} y derecha 9,0. ${diff > 0 ? "La izquierda pesa más." : "La derecha pesa más."}`;

  useReport(onChange, ready, hint);

  return (
    <div className="visual">
      <p className="equation">
        2x + 1 = 9 <span>con x = {formatNum(x, 1)}</span>
      </p>
      <svg className="plot balance" viewBox="0 0 360 250" role="img" aria-label="Balanza que se inclina según el valor de x">
        <polygon className="fulcrum" points="180,118 164,158 196,158" />
        <line className="beam" x1={leftEnd.x} y1={leftEnd.y} x2={rightEnd.x} y2={rightEnd.y} />
        <line className="string" x1={leftEnd.x} y1={leftEnd.y} x2={leftEnd.x} y2={leftEnd.y + 42} />
        <line className="string" x1={rightEnd.x} y1={rightEnd.y} x2={rightEnd.x} y2={rightEnd.y + 42} />
        <g className={ready ? "pan even" : "pan"}>
          <rect x={leftEnd.x - 42} y={leftEnd.y + 42} width="84" height="36" rx="10" />
          <text x={leftEnd.x} y={leftEnd.y + 66} textAnchor="middle">
            {formatNum(left, 1)}
          </text>
        </g>
        <g className={ready ? "pan even" : "pan"}>
          <rect x={rightEnd.x - 42} y={rightEnd.y + 42} width="84" height="36" rx="10" />
          <text x={rightEnd.x} y={rightEnd.y + 66} textAnchor="middle">
            9,0
          </text>
        </g>
      </svg>
      <Slider
        label="Valor de x"
        min={0}
        max={8}
        step={0.1}
        value={x}
        valueText={formatNum(x, 1)}
        onChange={(value) => setX(clamp(value, 0, 8))}
      />
    </div>
  );
}
