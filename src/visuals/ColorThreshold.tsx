import { useEffect, useState } from "react";
import { Slider } from "../components/Slider";
import type { VisualProps } from "../types";
import { useReport } from "../useReport";

const THRESHOLD = 64;

function colorName(value: number): string {
  if (value < 18) return "rojo";
  if (value < 34) return "naranja";
  if (value < 48) return "amarillo";
  if (value < THRESHOLD) return "verde";
  if (value < 82) return "azul";
  return "violeta";
}

export function ColorThreshold({ onChange }: VisualProps) {
  const [color, setColor] = useState(12);
  const [intensity, setIntensity] = useState(40);
  const [sawBlocked, setSawBlocked] = useState(false);
  const [sawGo, setSawGo] = useState(false);

  const electrons = color >= THRESHOLD ? Math.round(intensity / 12) : 0;
  const hue = (color / 100) * 270;
  const ready = sawBlocked && sawGo;

  useEffect(() => {
    if (color < THRESHOLD && intensity >= 70) setSawBlocked(true);
    if (color >= THRESHOLD && electrons > 0) setSawGo(true);
  }, [color, intensity, electrons]);

  let hint = "Primero dejá un color anterior al azul, con el brillo alto. Después pasate a azul o violeta.";
  if (sawBlocked && !sawGo) hint = "Ese color no soltó nada. Ahora subí hacia el azul o el violeta.";
  if (!sawBlocked && sawGo) hint = "Ya viste electrones. Ahora probá un rojo o amarillo con mucha luz.";
  if (ready) hint = "Viste los dos casos: mucha luz cálida quieta, y un color frío soltando electrones. Comprobá.";

  useReport(onChange, ready, hint);

  return (
    <div className="visual">
      <div className="lamp-scene">
        <div
          className="lamp"
          style={{
            background: `hsl(${hue} 80% ${42 + intensity * 0.2}%)`,
            opacity: 0.35 + intensity / 140,
          }}
          aria-hidden="true"
        />
        <div className="plate">
          {Array.from({ length: electrons }, (_, index) => (
            <span key={index} className="electron" style={{ animationDelay: `${index * 0.12}s`, left: `${12 + (index % 6) * 14}%` }} />
          ))}
        </div>
        <p className="electron-count">
          {electrons === 0 ? "No salen electrones" : `${electrons} electrones en camino`}
        </p>
      </div>
      <ul className="checks">
        <li className={sawBlocked ? "on" : ""}>Debajo del umbral, con mucha luz, sin electrones</li>
        <li className={sawGo ? "on" : ""}>Azul o violeta soltando electrones</li>
      </ul>
      <div className="slider-stack">
        <Slider
          accent="physics"
          label="Color de la lámpara"
          min={0}
          max={100}
          step={1}
          value={color}
          valueText={colorName(color)}
          onChange={setColor}
        />
        <Slider
          accent="physics"
          label="Brillo"
          min={0}
          max={100}
          step={1}
          value={intensity}
          valueText={`${intensity}%`}
          onChange={setIntensity}
        />
      </div>
    </div>
  );
}
