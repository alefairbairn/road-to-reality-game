export const STORAGE_KEY = "bitacora-alejandro-v1";

export type Progress = {
  completed: string[];
  sound: boolean;
};

export const EMPTY_PROGRESS: Progress = {
  completed: [],
  sound: true,
};

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const data = JSON.parse(raw) as Partial<Progress>;
    const completed = Array.isArray(data.completed)
      ? data.completed.filter((item): item is string => typeof item === "string")
      : [];
    return {
      completed,
      sound: typeof data.sound === "boolean" ? data.sound : true,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // El juego sigue en memoria si el navegador bloquea el almacenamiento.
  }
}
