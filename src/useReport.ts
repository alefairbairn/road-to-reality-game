import { useEffect } from "react";
import type { VisualState } from "./types";

export function useReport(
  onChange: (state: VisualState) => void,
  ready: boolean,
  hint: string,
): void {
  useEffect(() => {
    onChange({ ready, hint });
  }, [onChange, ready, hint]);
}
