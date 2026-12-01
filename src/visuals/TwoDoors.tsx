import { useState } from "react";
import type { VisualProps } from "../types";
import { useReport } from "../useReport";

const BINS = 28;
const BATCH = 30;
const NEED = 60;

type Mode = "free" | "watch";

function emptyBins(): number[] {
  return Array.from({ length: BINS }, () => 0);
}

function sampleInterference(): number {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const x = Math.random();
    const fringe = Math.cos(5 * Math.PI * x) ** 2;
    if (Math.random() < fringe) return x;
  }
  return 0.5;
}

function sampleWatched(): number {
  const center = Math.random() < 0.5 ? 0.3 : 0.7;
  const gaussian = Math.sqrt(-2 * Math.log(Math.random() || 1e-9)) * Math.cos(2 * Math.PI * Math.random());
  return Math.min(0.98, Math.max(0.02, center + gaussian * 0.055));
}

function addHits(bins: number[], mode: Mode): { bins: number[]; dots: number[] } {
  const next = bins.slice();
  const dots: number[] = [];
  for (let index = 0; index < BATCH; index += 1) {
    const x = mode === "free" ? sampleInterference() : sampleWatched();
    dots.push(x);
    next[Math.min(BINS - 1, Math.floor(x * BINS))] += 1;
  }
  return { bins: next, dots };
}

function total(bins: number[]): number {
  return bins.reduce((sum, value) => sum + value, 0);
}

export function TwoDoors({ onChange }: VisualProps) {
  const [freeBins, setFreeBins] = useState(emptyBins);
  const [watchBins, setWatchBins] = useState(emptyBins);
  const [dots, setDots] = useState<number[]>([]);
  const [mode, setMode] = useState<Mode>("free");
  const [choice, setChoice] = useState<Mode | null>(null);

  const freeCount = total(freeBins);
  const watchCount = total(watchBins);
  const enough = freeCount >= NEED && watchCount >= NEED;
  const ready = enough && choice === "free";

  let hint = "Soltá un puñado en los dos modos hasta juntar 60 impactos en cada gráfico.";
  if (enough && choice === null) hint = "Ya hay bastante en los dos gráficos. Marcá dónde ves franjas.";
  else if (enough && choice === "watch") {
    hint = "Esos dos montones no son franjas. Las franjas son las rayas de lleno y vacío del otro modo.";
  } else if (ready) hint = "Las franjas están en el modo sin mirar. Ya podés comprobar.";
  else if (freeCount >= NEED) hint = "El modo sin mirar ya tiene bastante. Ahora soltá partículas mirando.";
  else if (watchCount >= NEED) hint = "El modo mirando ya tiene bastante. Ahora soltá partículas sin mirar.";

  useReport(onChange, ready, hint);

  function launch() {
    if (mode === "free") {
      const result = addHits(freeBins, "free");
      setFreeBins(result.bins);
      setDots(result.dots);
    } else {
      const result = addHits(watchBins, "watch");
      setWatchBins(result.bins);
      setDots(result.dots);
    }
  }

  return (
    <div className="visual">
      <div className="mode-switch" role="group" aria-label="Modo de las partículas">
        <button type="button" aria-pressed={mode === "free"} onClick={() => setMode("free")}>
          Sin mirar
        </button>
        <button type="button" aria-pressed={mode === "watch"} onClick={() => setMode("watch")}>
          Mirando
        </button>
      </div>
      <button type="button" className="launch" onClick={launch}>
        Soltar un puñado
      </button>
      <Doors dots={dots} />
      <div className="hist-grid">
        <Histogram title="Sin mirar" bins={freeBins} active={mode === "free"} />
        <Histogram title="Mirando" bins={watchBins} active={mode === "watch"} />
      </div>
      <p className="caption">¿Dónde aparecen las franjas, esas zonas llenas y vacías?</p>
      <div className="choices" role="group" aria-label="Dónde aparecen las franjas">
        <button type="button" aria-pressed={choice === "free"} onClick={() => setChoice("free")}>
          Sin mirar
        </button>
        <button type="button" aria-pressed={choice === "watch"} onClick={() => setChoice("watch")}>
          Mirando
        </button>
      </div>
    </div>
  );
}

function Doors({ dots }: { dots: number[] }) {
  return (
    <svg className="doors" viewBox="0 0 360 148" role="img" aria-label="Pared con dos puertas y golpes en la pantalla">
      <rect className="screen" x="24" y="108" width="312" height="22" rx="8" />
      <rect className="wall" x="24" y="36" width="108" height="28" rx="6" />
      <rect className="wall" x="164" y="36" width="56" height="28" rx="6" />
      <rect className="wall" x="252" y="36" width="84" height="28" rx="6" />
      <text className="gap-label" x="148" y="86" textAnchor="middle">
        1
      </text>
      <text className="gap-label" x="236" y="86" textAnchor="middle">
        2
      </text>
      {dots.map((dot, index) => (
        <circle key={`${dot}-${index}`} className="hit" cx={24 + dot * 312} cy={119} r="3.5" />
      ))}
    </svg>
  );
}

function Histogram({ title, bins, active }: { title: string; bins: number[]; active: boolean }) {
  const peak = Math.max(1, ...bins);
  const count = total(bins);
  return (
    <figure className={`hist ${active ? "active" : ""}`}>
      <figcaption>
        {title} · {count}
      </figcaption>
      <div className="bars" aria-hidden="true">
        {bins.map((value, index) => (
          <span key={index} style={{ height: `${(value / peak) * 100}%` }} />
        ))}
      </div>
    </figure>
  );
}
