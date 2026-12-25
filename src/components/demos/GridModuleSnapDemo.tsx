"use client";
import React, { useState } from "react";
const POS = [
  { x: 0, y: 0, n: "01" },
  { x: 1, y: 0, n: "02" },
  { x: 0, y: 1, n: "03" },
  { x: 1, y: 1, n: "04" },
];
export function GridModuleSnapDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  pad?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const cur = POS[idx];
  return (
    <div
      className="rm-gms"
      data-craft="grid-module-snap"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-gms{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:grid;place-items:center;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-gms,.rm-gms[data-dark='true']){background:#111112}.gms-grid{position:relative;width:46cqw;height:30cqw;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:2.5cqw}.gms-slot{appearance:none;border:1.5px dashed rgba(24,24,27,.22);background:transparent;border-radius:1.4cqw;cursor:pointer;font:600 2cqw ui-monospace,monospace;color:rgba(24,24,27,.45)}.gms-block{position:absolute;left:0;top:0;width:calc(50% - 1.25cqw);height:calc(50% - 1.25cqw);background:#E0311F;border-radius:1.4cqw;pointer-events:none;transition:transform var(--ms) cubic-bezier(.22,1,.36,1);display:grid;place-items:center;color:#fff;font:700 2.4cqw ui-monospace,monospace}"
        }
      </style>
      <div className="gms-grid">
        {POS.map((p, i) => (
          <button
            key={p.n}
            type="button"
            className="gms-slot"
            onClick={() => setIdx(i)}
          >
            {p.n}
          </button>
        ))}
        <div
          className="gms-block"
          style={{ transform: `translate(${cur.x * 111.5}%, ${cur.y * 118}%)` }}
        >
          {cur.n}
        </div>
      </div>
    </div>
  );
}
