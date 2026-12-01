import type { ComponentType } from "react";

export const LEVEL_ORDER = [
  "plano",
  "reloj",
  "balanza",
  "puertas",
  "pendiente",
  "cohetes",
  "giro",
  "chance",
  "area",
  "color",
] as const;

export type LevelId = (typeof LEVEL_ORDER)[number];

export type Kind = "math" | "physics";

export type Intent = {
  id: string;
  keywords: string[];
  answer: string;
};

export type VisualState = {
  ready: boolean;
  hint: string;
};

export type VisualProps = {
  onChange: (state: VisualState) => void;
};

export type LevelCopy = {
  kind: Kind;
  title: string;
  blurb: string;
  goal: string;
  paragraphs: string[];
  greeting: string;
  suggested: string[];
  fallbackLead: string;
  intents: Intent[];
};

export type Level = LevelCopy & {
  id: LevelId;
  index: number;
  Visual: ComponentType<VisualProps>;
};
