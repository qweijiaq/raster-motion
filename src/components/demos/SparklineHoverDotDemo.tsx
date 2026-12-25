"use client";
import React, { useState } from "react";
import { surface, dragAxis } from "./wave-input";
export function SparklineHoverDotDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  radius = 5,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  radius?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const values = [34, 62, 53, 79, 56, 84, 69];
  const names = cn
    ? ["一", "二", "三", "四", "五", "六", "日"]
    : ["M", "T", "W", "T", "F", "S", "S"];
  const [idx, set] = useState(5);
  const x = (i: number) => 8 + i * 24;
  const y = (i: number) => 88 - values[i] * 0.84;
  const probe = dragAxis(cn ? "本周数据" : "Week", idx, 0, 6, set);

  return (
    <div
      data-craft="sparkline-hover-dot"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.microline{width:73cqw;padding:4cqw 3cqw 2cqw}.microline .readout{padding-left:1.6cqw}.microline g,.microline circle{transition:transform calc(.58*var(--tempo)) var(--settle),cy calc(.58*var(--tempo)) var(--settle)}.dayrow{display:flex;justify-content:space-between}.dayrow button{width:8.4cqw;height:8.4cqw;font-size:3cqw;color:var(--sub);border-radius:50%}.dayrow [aria-pressed=true]{background:var(--ink);color:var(--paper)}`}</style>

      <div className="plate microline">
        <output className="readout">
          {cn
            ? "周" + names[idx]
            : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][idx]}
          　{values[idx]}
        </output>
        <div
          className="probelayer"
          {...probe}
          {...surface(
            (u) =>
              set(Math.max(0, Math.min(6, Math.round((160 * u - 8) / 24)))),
            undefined,
            true,
          )}
          aria-valuetext={names[idx] + " " + values[idx]}
        >
          <svg viewBox="0 0 160 84" width="100%" aria-hidden>
            <path
              d={"M" + values.map((_, i) => x(i) + " " + y(i)).join("L")}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <g style={{ transform: `translateX(${x(idx)}px)` }}>
              <path d="M0 10V79" stroke="currentColor" strokeOpacity=".25" />
              <circle cy={y(idx)} r={radius} fill="var(--accent)" />
            </g>
          </svg>
        </div>
        <div className="dayrow">
          {names.map((s, i) => (
            <button
              type="button"
              key={i}
              aria-label={(cn ? "周" : "Day " + (i + 1) + " ") + s}
              aria-pressed={idx === i}
              onClick={() => set(i)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
