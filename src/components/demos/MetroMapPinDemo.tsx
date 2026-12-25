"use client";
import React, { useState } from "react";
const STOPS = [
  { x: 18, y: 54, n: "A1" },
  { x: 42, y: 34, n: "B2" },
  { x: 64, y: 54, n: "C3" },
  { x: 82, y: 34, n: "D4" },
];
export function MetroMapPinDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 420,
  travel = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(1);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const cur = STOPS[idx];
  return (
    <div
      className="rm-mmp"
      data-craft="metro-map-pin"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-mmp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6cqw;padding:6cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-mmp,.rm-mmp[data-dark='true']){background:#111112;color:#F4F4F5}.mmp-svg{width:84cqw;height:auto;overflow:visible}.mmp-dot{transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.mmp-btns{display:flex;gap:2.2cqw}.mmp-btns button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1.2cqw 3.2cqw;border-radius:99px;font-size:2.1cqw;font-weight:620;cursor:pointer}.mmp-btns button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}"
        }
      </style>
      <svg viewBox="0 0 100 72" className="mmp-svg" aria-label="Metro map">
        <polyline
          points="18,54 42,34 64,54 82,34"
          fill="none"
          stroke="rgba(24,24,27,.2)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {STOPS.map((s, i) => (
          <g key={s.n} onClick={() => setIdx(i)} style={{ cursor: "pointer" }}>
            <circle
              cx={s.x}
              cy={s.y}
              r="4.2"
              fill="#fff"
              stroke="#18181B"
              strokeWidth="1.8"
            />
            <text
              x={s.x}
              y={s.y + 12}
              textAnchor="middle"
              fontSize="5.2"
              fontWeight="600"
              fill="currentColor"
            >
              {s.n}
            </text>
          </g>
        ))}
        <g
          className="mmp-dot"
          style={{ transform: `translate(${cur.x}px, ${cur.y}px)` }}
        >
          <circle r={travel * 0.6} fill="rgba(224,49,31,.2)" />
          <circle r="4.8" fill="#E0311F" />
        </g>
      </svg>
      <div className="mmp-btns">
        {STOPS.map((s, i) => (
          <button
            key={s.n}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {lang === "zh" ? "站点 " + s.n : s.n}
          </button>
        ))}
      </div>
    </div>
  );
}
