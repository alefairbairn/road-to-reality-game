import { useEffect, useRef, useState } from "react";
import { Slider } from "../components/Slider";
import { clamp, formatNum, gammaOf } from "../math";
import type { VisualProps } from "../types";
import { useReport } from "../useReport";

const T0 = 1.35;
const PANEL_W = 300;
const MID_Y = 88;
const FULL_L = 96;

function geometry(beta: number) {
  const safe = clamp(beta, 0, 0.95);
  const ratio = safe <= 0.0001 ? 0 : safe / Math.sqrt(1 - safe * safe);
  const halfRaw = FULL_L * ratio;
  const scale = Math.min(1, 250 / Math.max(halfRaw * 2, 1));
  const vertical = FULL_L * scale;
  return {
    half: halfRaw * scale,
    top: MID_Y - vertical / 2,
    bottom: MID_Y + vertical / 2,
    scale,
    cx: PANEL_W / 2,
  };
}

function bounceY(phase: number, top: number, bottom: number): number {
  const tri = phase < 0.5 ? phase * 2 : 2 - phase * 2;
  return bottom - tri * (bottom - top);
}

function zigzagPoint(phase: number, geo: ReturnType<typeof geometry>) {
  if (phase < 0.5) {
    const along = phase / 0.5;
    return {
      x: geo.cx - geo.half + along * geo.half,
      y: geo.bottom + (geo.top - geo.bottom) * along,
    };
  }
  const along = (phase - 0.5) / 0.5;
  return {
    x: geo.cx + along * geo.half,
    y: geo.top + (geo.bottom - geo.top) * along,
  };
}

export function LightClock({ onChange }: VisualProps) {
  const [beta, setBeta] = useState(0.2);
  const [ticks, setTicks] = useState({ rest: 0, trip: 0 });
  const betaRef = useRef(beta);
  const restDot = useRef<SVGCircleElement>(null);
  const tripDot = useRef<SVGCircleElement>(null);
  betaRef.current = beta;

  const gamma = gammaOf(beta);
  const geo = geometry(beta);
  const ready = gamma >= 2;
  const hint = ready
    ? `Un tick del viajero dura ${formatNum(gamma)} veces el del quieto. Ya llega al doble: comprobá.`
    : `Ahora el viajero tarda ${formatNum(gamma)} veces más. Subí la velocidad hasta 2,00.`;

  useReport(onChange, ready, hint);

  useEffect(() => {
    let alive = true;
    let frame = 0;
    let last = performance.now();
    let restAcc = 0;
    let tripAcc = 0;

    const loop = (now: number) => {
      if (!alive) return;
      if (!document.hidden) {
        const dt = Math.min(0.05, (now - last) / 1000);
        const current = gammaOf(betaRef.current);
        restAcc += dt / T0;
        tripAcc += dt / (T0 * current);
        const restPhase = restAcc % 1;
        const tripPhase = tripAcc % 1;
        const shape = geometry(betaRef.current);
        if (restDot.current) {
          restDot.current.setAttribute("cx", String(PANEL_W / 2));
          restDot.current.setAttribute("cy", String(bounceY(restPhase, 40, 136)));
        }
        if (tripDot.current) {
          const point = zigzagPoint(tripPhase, shape);
          tripDot.current.setAttribute("cx", String(point.x));
          tripDot.current.setAttribute("cy", String(point.y));
        }
        const restTicks = Math.floor(restAcc);
        const tripTicks = Math.floor(tripAcc);
        setTicks((prev) =>
          prev.rest === restTicks && prev.trip === tripTicks ? prev : { rest: restTicks, trip: tripTicks },
        );
      }
      last = now;
      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
    };
  }, []);

  const trail = `${geo.cx - geo.half},${geo.bottom} ${geo.cx},${geo.top} ${geo.cx + geo.half},${geo.bottom}`;

  return (
    <div className="visual">
      <div className="clock-grid">
        <figure>
          <svg viewBox="0 0 300 170" role="img" aria-label="Reloj de luz quieto, con la luz subiendo y bajando">
            <line className="mirror" x1="118" y1="40" x2="182" y2="40" />
            <line className="mirror" x1="118" y1="136" x2="182" y2="136" />
            <line className="path-line" x1="150" y1="40" x2="150" y2="136" />
            <circle ref={restDot} className="photon" cx="150" cy="136" r="7" />
          </svg>
          <figcaption>
            <strong>{ticks.rest}</strong>
            <span>ticks al lado del reloj</span>
          </figcaption>
        </figure>
        <figure>
          <svg viewBox="0 0 300 170" role="img" aria-label="Rastro de la luz cuando el reloj viaja">
            <line className="mirror" x1={geo.cx - geo.half - 10} y1={geo.top} x2={geo.cx + geo.half + 10} y2={geo.top} />
            <line className="mirror" x1={geo.cx - geo.half - 10} y1={geo.bottom} x2={geo.cx + geo.half + 10} y2={geo.bottom} />
            <polyline className="path-line trip" points={trail} />
            <circle ref={tripDot} className="photon trip" cx={geo.cx - geo.half} cy={geo.bottom} r="7" />
          </svg>
          <figcaption>
            <strong>{ticks.trip}</strong>
            <span>ticks del reloj que viaja</span>
          </figcaption>
        </figure>
      </div>
      <p className="caption">
        El dibujo de la derecha es el rastro de la luz visto de afuera.
        {geo.scale < 0.999 ? " Si el zigzag no entra, lo achico: los ticks de abajo no se achican." : ""}
      </p>
      <Slider
        accent="physics"
        label="Velocidad del reloj"
        min={0}
        max={0.95}
        step={0.01}
        value={beta}
        valueText={`${formatNum(beta)} c · ×${formatNum(gamma)}`}
        onChange={setBeta}
      />
    </div>
  );
}
