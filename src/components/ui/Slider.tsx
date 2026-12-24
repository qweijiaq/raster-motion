"use client";

import React, { useRef, useState } from "react";

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
  action?: React.ReactNode;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  action,
}: SliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const percent = max > min ? ((value - min) / (max - min)) * 100 : 0;

  const update = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const snapped = Math.round((ratio * (max - min)) / step) * step + min;
    onChange(clamp(Number(snapped.toFixed(4)), min, max));
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2 text-[13px]">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <span className="text-[var(--ink-secondary)]">{label}</span>
          {action}
        </div>
        <span className="font-mono-tabular font-semibold text-[var(--ink-primary)] shrink-0">
          {value}
          {unit}
        </span>
      </div>

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={unit ? value + " " + unit : undefined}
        onPointerDown={(e) => {
          e.preventDefault();
          e.currentTarget.focus({ preventScroll: true });
          e.currentTarget.setPointerCapture(e.pointerId);
          setActive(true);
          update(e.clientX);
        }}
        onPointerMove={(e) => {
          if (active) update(e.clientX);
        }}
        onPointerUp={() => setActive(false)}
        onPointerCancel={() => setActive(false)}
        onKeyDown={(e) => {
          if (e.key === "Home" || e.key === "End") {
            e.preventDefault();
            onChange(e.key === "Home" ? min : max);
          } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
            e.preventDefault();
            onChange(clamp(value + step, min, max));
          } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
            e.preventDefault();
            onChange(clamp(value - step, min, max));
          }
        }}
        className="relative h-5 flex items-center cursor-ew-resize touch-none select-none"
      >
        <div className="relative w-full h-[1px] bg-[var(--line-strong)]">
          <div
            className="absolute left-0 top-0 h-[1.5px] -translate-y-[0.25px] bg-[var(--ink-primary)]"
            style={{ width: `${percent}%` }}
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[var(--ink-primary)] transition-transform duration-[140ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              left: `${percent}%`,
              transform: `scale(${active ? 1.35 : 1})`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
