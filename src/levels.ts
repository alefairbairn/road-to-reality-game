import { COPY } from "./content";
import type { Level, LevelId } from "./types";
import { LEVEL_ORDER } from "./types";
import { AmplitudeChance } from "./visuals/AmplitudeChance";
import { AreaRects } from "./visuals/AreaRects";
import { ColorThreshold } from "./visuals/ColorThreshold";
import { ComplexTurn } from "./visuals/ComplexTurn";
import { EquationBalance } from "./visuals/EquationBalance";
import { LightClock } from "./visuals/LightClock";
import { PlaneDistance } from "./visuals/PlaneDistance";
import { RocketSum } from "./visuals/RocketSum";
import { SlopeCurve } from "./visuals/SlopeCurve";
import { TwoDoors } from "./visuals/TwoDoors";

const VISUALS = {
  plano: PlaneDistance,
  reloj: LightClock,
  balanza: EquationBalance,
  puertas: TwoDoors,
  pendiente: SlopeCurve,
  cohetes: RocketSum,
  giro: ComplexTurn,
  chance: AmplitudeChance,
  area: AreaRects,
  color: ColorThreshold,
} as const;

export const LEVELS: Level[] = LEVEL_ORDER.map((id, index) => ({
  id,
  index: index + 1,
  Visual: VISUALS[id],
  ...COPY[id],
}));

for (const level of LEVELS) {
  const expected = level.index % 2 === 1 ? "math" : "physics";
  if (level.kind !== expected) {
    throw new Error(`La estación ${level.id} rompe la alternancia de matemática y física.`);
  }
}

export function levelById(id: string): Level | undefined {
  return LEVELS.find((level) => level.id === id);
}

export function isUnlocked(level: Level, completed: readonly string[]): boolean {
  const position = LEVELS.findIndex((item) => item.id === level.id);
  if (position <= 0) return true;
  return completed.includes(LEVELS[position - 1].id);
}

export function nextLevel(id: LevelId): Level | null {
  const position = LEVELS.findIndex((level) => level.id === id);
  return LEVELS[position + 1] ?? null;
}
