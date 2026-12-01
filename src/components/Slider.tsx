import { useId } from "react";
import type { Kind } from "../types";

type Props = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  valueText: string;
  onChange: (value: number) => void;
  accent?: Kind;
};

export function Slider({
  label,
  value,
  min,
  max,
  step,
  valueText,
  onChange,
  accent = "math",
}: Props) {
  const id = useId();
  return (
    <label className={`slider accent-${accent}`} htmlFor={id}>
      <span className="slider-top">
        <span>{label}</span>
        <span className="slider-value">{valueText}</span>
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueText}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}
