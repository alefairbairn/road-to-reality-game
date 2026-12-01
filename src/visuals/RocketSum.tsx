import { useState } from "react";
import { Slider } from "../components/Slider";
import { classicalSum, formatNum, relativisticSum } from "../math";
import type { VisualProps } from "../types";
import { useReport } from "../useReport";

function barWidth(speed: number): string {
  return `${Math.min(100, (speed / 1.8) * 100)}%`;
}

export function RocketSum({ onChange }: VisualProps) {
  const [v, setV] = useState(0.3);
  const [w, setW] = useState(0.3);
  const common = classicalSum(v, w);
  const capped = relativisticSum(v, w);
  const ready = v >= 0.8 && w >= 0.8 && common > 1 && capped < 1;
  const hint = ready
    ? `Suma común ${formatNum(common)} c, que se pasa. Suma con tope ${formatNum(capped)} c, debajo de la luz. Comprobá.`
    : `Ahora la común da ${formatNum(common)} c y la del tope ${formatNum(capped)} c. Subí las dos hasta 0,80 c o más.`;

  useReport(onChange, ready, hint);

  return (
    <div className="visual">
      <div className="speed-chart" aria-hidden="true">
        <div className="light-mark" style={{ left: `${(1 / 1.8) * 100}%` }}>
          luz
        </div>
        <div className="speed-row">
          <span>Suma común</span>
          <div className="track">
            <i className={common > 1 ? "over" : ""} style={{ width: barWidth(common) }} />
          </div>
          <strong>{formatNum(common)} c</strong>
        </div>
        <div className="speed-row">
          <span>Con tope</span>
          <div className="track">
            <i className="safe" style={{ width: barWidth(capped) }} />
          </div>
          <strong>{formatNum(capped)} c</strong>
        </div>
      </div>
      <p className="formula">(v + w) / (1 + v·w), con v y w en fracciones de la luz</p>
      <div className="slider-stack">
        <Slider
          accent="physics"
          label="Nave de afuera"
          min={0}
          max={0.9}
          step={0.01}
          value={v}
          valueText={`${formatNum(v)} c`}
          onChange={setV}
        />
        <Slider
          accent="physics"
          label="Nave lanzada hacia adelante"
          min={0}
          max={0.9}
          step={0.01}
          value={w}
          valueText={`${formatNum(w)} c`}
          onChange={setW}
        />
      </div>
    </div>
  );
}
