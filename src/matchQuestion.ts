import type { Intent } from "./types";

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function matchIntent(question: string, intents: readonly Intent[]): Intent | null {
  const normalized = normalize(question);
  if (normalized.length < 2) return null;

  let best: { intent: Intent; score: number } | null = null;

  for (const intent of intents) {
    let score = 0;
    for (const raw of intent.keywords) {
      const keyword = normalize(raw);
      if (keyword.length < 4) continue;
      if (!normalized.includes(keyword)) continue;
      const phraseBonus = keyword.includes(" ") ? 5 : 0;
      score += 3 + phraseBonus + keyword.length / 5;
    }
    if (!best || score > best.score) best = { intent, score };
  }

  if (!best || best.score < 3) return null;
  return best.intent;
}

export function fallbackFor(lead: string, suggested: readonly string[]): string {
  const options = suggested.map((item) => `«${item}»`).join(" · ");
  return `${lead} Esa no la tengo preparada para esta estación. Seguí con lo que se ve en la pantalla y, si querés, preguntame: ${options}.`;
}
