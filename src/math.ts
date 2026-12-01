export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function formatNum(value: number, digits = 2): string {
  return value.toFixed(digits).replace(".", ",");
}

export function gammaOf(beta: number): number {
  const safe = clamp(beta, 0, 0.999);
  return 1 / Math.sqrt(1 - safe * safe);
}

export function classicalSum(v: number, w: number): number {
  return v + w;
}

export function relativisticSum(v: number, w: number): number {
  return (v + w) / (1 + v * w);
}

export function snapTenth(value: number): number {
  return Math.round(value * 10) / 10;
}
