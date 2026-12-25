"use client";
import React, { useState } from "react";
const DIRS = [
  { l: "N", deg: 0 },
  { l: "E", deg: 90 },
  { l: "S", deg: 180 },
  { l: "W", deg: 270 },
];
export function CompassRoseNorthDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 520,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const ms = reducedMotion
    ? 0
    : Math.max(160, Math.round(duration / speedScale));
  const cur = DIRS[idx];
  return (
    <div
      className="rm-crn"
      data-craft="compass-rose-north"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-crn{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-crn,.rm-crn[data-dark='true']){background:#111112;color:#F4F4F5}.crn-svg{width:29cqw;height:29cqw}.crn-needle{transform-origin:50px 50px;transition:transform var(--ms) cubic-bezier(.34,1.38,.64,1)}.crn-row{display:flex;gap:2cqw}.crn-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1cqw 3cqw;border-radius:99px;font:650 2.1cqw ui-monospace,monospace;cursor:pointer}.crn-row button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}"
        }
      </style>
      <svg viewBox="0 0 100 100" className="crn-svg">
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="#fff"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        <g
          className="crn-needle"
          style={{ transform: `rotate(${cur.deg}deg)` }}
        >
          <polygon points="50,14 58,50 42,50" fill="#E0311F" />
          <polygon points="50,86 58,50 42,50" fill="#18181B" />
          <circle
            cx="50"
            cy="50"
            r="4"
            fill="#fff"
            stroke="#18181B"
            strokeWidth="1.5"
          />
        </g>
      </svg>
      <div className="crn-row">
        {DIRS.map((d, i) => (
          <button
            key={d.l}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {d.l} · {d.deg}°
          </button>
        ))}
      </div>
    </div>
  );
}
