"use client";
import React, { useState } from "react";
import { usePull } from "./wave-input";
export function MagnetPaperclipsPullDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  pull = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  pull?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [on, set] = useState(false);
  const flip = () => set(!on);
  const drag = usePull((x) => set(x > 0), flip);
  return (
    <div
      data-craft="magnet-paperclips-pull"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.clipfield{width:74cqw;height:40cqw;position:relative;display:flex;flex-direction:column;justify-content:center;gap:3cqw}.clipfield b{position:absolute;left:4cqw;height:27cqw;width:20cqw;display:grid;place-items:center;font-size:5cqw;letter-spacing:.06em;border-radius:2.4cqw;background:#d7331e;color:white;box-shadow:var(--lift-shadow);transition:transform var(--tempo) var(--settle)}.clipfield svg{position:relative;left:47cqw;transform-origin:0 50%;transform:translateX(var(--off)) rotate(var(--angle));transition:transform var(--tempo) var(--spring);transition-delay:calc(var(--tempo)*var(--step)*.08)}
.clipfield[aria-pressed=true] b{transform:translateX(var(--reach))}.clipfield[aria-pressed=true] svg{transform:translateX(calc(var(--reach) - 23cqw));transition-delay:calc(var(--tempo)*(.33 + var(--step)*.09))}`}</style>

      <button
        type="button"
        className="clipfield"
        aria-pressed={on}
        aria-label={cn ? "磁铁" : "Magnet"}
        {...drag.handlers}
        style={{ "--reach": Math.min(23, pull) + "cqw" } as React.CSSProperties}
      >
        <b>N</b>
        {[-1, 0, 1].map((k, i) => (
          <svg
            key={k}
            width="20cqw"
            viewBox="0 0 66 16"
            style={
              {
                "--step": i,
                "--angle": k * 12 + "deg",
                "--off": Math.abs(k) * 3 + "cqw",
              } as React.CSSProperties
            }
            aria-hidden
          >
            <path
              d="M42 1H8a7 7 0 0 0 0 14h49a5 5 0 0 0 0-10H11a3 3 0 0 0 0 6h36"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        ))}
      </button>
      <div className="wave-hint">
        {on
          ? cn
            ? "向左拉开"
            : "Pull apart"
          : cn
            ? "向右推近"
            : "Move closer"}
      </div>
    </div>
  );
}
