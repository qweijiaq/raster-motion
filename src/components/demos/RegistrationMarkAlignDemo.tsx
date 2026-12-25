"use client";
import React, { useState } from "react";
import { dragAxis } from "./wave-input";
export function RegistrationMarkAlignDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 420,
  spread = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  spread?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [offset, set] = useState(spread);
  const align = () => set(offset ? 0 : spread);
  return (
    <div
      data-craft="registration-mark-align"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`.regproof{width:64cqw;background:#fff}.regproof g{mix-blend-mode:multiply;transition:transform var(--tempo) var(--settle)}[data-wave="3"] .plate.regproof{background:#fff}:is([data-theme='dark'] [data-craft='registration-mark-align'],[data-craft='registration-mark-align'][data-dark='true']) .plate.regproof{background:#e7e5df;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16),0 18px 34px -18px rgba(0,0,0,.78)}
`}</style>

      <div
        className="plate regproof"
        {...dragAxis(
          cn ? "套印偏移" : "Registration offset",
          offset,
          0,
          24,
          set,
        )}
      >
        <svg viewBox="0 0 120 74" width="100%" aria-hidden>
          {["#00acc9", "#ef3683", "#efbf09", "#232328"].map((ink, i) => (
            <g
              key={ink}
              transform={`translate(${60 + [1, -0.45, -0.85, 0][i] * offset} ${37 + [-0.35, 0.78, -0.56, 0][i] * offset})`}
              stroke={ink}
              fill="none"
              strokeWidth="1.8"
            >
              <circle r="18" />
              <path d="M-24 0H24 M0 -24V24" />
            </g>
          ))}
        </svg>
      </div>
      <div className="wave-row">
        <button type="button" className="wave-key primary" onClick={align}>
          {offset
            ? cn
              ? "四色套准"
              : "Register"
            : cn
              ? "分开色版"
              : "Separate"}
        </button>
        <output className="readout">{(offset / 10).toFixed(1)} mm</output>
      </div>
    </div>
  );
}
