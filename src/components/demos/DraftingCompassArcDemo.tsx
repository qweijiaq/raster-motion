"use client";
import React, { useState } from "react";
import { surface, dragAxis } from "./wave-input";
export function DraftingCompassArcDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 620,
  angle = 240,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [sweep, set] = useState(angle);
  const path = dragAxis(cn ? "弧度" : "Arc", sweep, 0, 360, set, false, 5);
  function trace(x: number, y: number) {
    if (Math.hypot(x - 0.5, y - 0.5) > 0.1)
      set(
        Math.round(
          ((Math.atan2(x - 0.5, 0.5 - y) * 180) / Math.PI + 360) % 360,
        ),
      );
  }
  return (
    <div
      data-craft="drafting-compass-arc"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`.arcboard{width:45cqw}.arcboard g,.arcboard circle{transition:transform var(--tempo) var(--settle),stroke-dashoffset var(--tempo) var(--settle)}`}</style>

      <div
        className="plate arcboard"
        {...path}
        {...surface(trace)}
        aria-valuetext={sweep + "°"}
      >
        <svg viewBox="0 0 100 100" width="100%" aria-hidden>
          <circle
            cx="50"
            cy="50"
            r="37"
            fill="none"
            stroke="currentColor"
            opacity=".13"
            strokeDasharray="1 3"
          />
          <circle
            cx="50"
            cy="50"
            r="37"
            pathLength="360"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeDasharray="360"
            strokeDashoffset={360 - sweep}
            transform="rotate(-90 50 50)"
          />
          <g
            style={{
              transform: `rotate(${sweep}deg)`,
              transformOrigin: "50% 50%",
            }}
          >
            <path
              d="M50 50 L45 29 L50 13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <circle cx="50" cy="13" r="3" fill="var(--accent)" />
            <circle cx="45" cy="29" r="3" fill="currentColor" />
          </g>
          <circle cx="50" cy="50" r="3.4" fill="currentColor" />
        </svg>
      </div>
      <div className="wave-row">
        <output className="readout">{sweep}°</output>
        <button
          type="button"
          className="wave-key primary"
          onClick={() => set(sweep === 360 ? 0 : 360)}
        >
          {sweep === 360
            ? cn
              ? "收回"
              : "Retract"
            : cn
              ? "画整圆"
              : "Finish circle"}
        </button>
      </div>
    </div>
  );
}
