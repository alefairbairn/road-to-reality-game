import { useState } from "react";
import { Slider } from "../components/Slider";
import type { VisualProps } from "../types";
import { useReport } from "../useReport";

function percent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function AmplitudeChance({ onChange }: VisualProps) {
  const [degrees, setDegrees] = useState(18);
  const [tally, setTally] = useState({ a: 0, b: 0 });
  const [balancedShots, setBalancedShots] = useState(0);
  const [last, setLast] = useState<"A" | "B" | null>(null);

  const radians = (degrees * Math.PI) / 180;
  const ampA = Math.cos(radians);
  const ampB = Math.sin(radians);
  const chanceA = ampA * ampA;
  const chanceB = ampB * ampB;
  const balanced = chanceA >= 0.45 && chanceA <= 0.55;
  const ready = balanced && balancedShots >= 10;
  const hint = ready
    ? `Chances cerca de la mitad y ${balancedShots} mediciones en esa zona. Comprobá.`
    : `Chances ${percent(chanceA)} y ${percent(chanceB)}. Mediciones con las dos parejas: ${balancedShots}/10.`;

  useReport(onChange, ready, hint);

  function measure() {
    const result = Math.random() < chanceA ? "A" : "B";
    setLast(result);
    setTally((current) => (result === "A" ? { ...current, a: current.a + 1 } : { ...current, b: current.b + 1 }));
    if (balanced) setBalancedShots((count) => count + 1);
  }

  return (
    <div className="visual">
      <div className="amp-grid">
        <AmpCard name="Camino A" amplitude={ampA} chance={chanceA} count={tally.a} hot={last === "A"} />
        <AmpCard name="Camino B" amplitude={ampB} chance={chanceB} count={tally.b} hot={last === "B"} />
      </div>
      <p className="caption">
        La chance es el largo al cuadrado. {last ? `La última medición salió ${last}.` : "Todavía no mediste."}{" "}
        Recuento total: {tally.a + tally.b}.
      </p>
      <Slider
        accent="physics"
        label="Mezcla de los dos caminos"
        min={0}
        max={90}
        step={1}
        value={degrees}
        valueText={`${degrees}°`}
        onChange={setDegrees}
      />
      <div className="action-row">
        <button type="button" onClick={measure}>
          Medir una vez
        </button>
        <button
          type="button"
          className="ghost"
          onClick={() => {
            setTally({ a: 0, b: 0 });
            setBalancedShots(0);
            setLast(null);
          }}
        >
          Reiniciar recuento
        </button>
      </div>
    </div>
  );
}

function AmpCard({
  name,
  amplitude,
  chance,
  count,
  hot,
}: {
  name: string;
  amplitude: number;
  chance: number;
  count: number;
  hot: boolean;
}) {
  return (
    <article className={`amp ${hot ? "hot" : ""}`}>
      <h3>{name}</h3>
      <div className="arrow-lane" aria-hidden="true">
        <span style={{ width: `${amplitude * 100}%` }} />
      </div>
      <p>Largo {amplitude.toFixed(2).replace(".", ",")}</p>
      <div className="prob-lane" aria-hidden="true">
        <span style={{ width: `${chance * 100}%` }} />
      </div>
      <p>Chance {percent(chance)}</p>
      <p className="count">{count} veces</p>
    </article>
  );
}
