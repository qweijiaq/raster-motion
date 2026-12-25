"use client";
import React, { useState } from "react";
export function HeatmapCellWaveDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  stagger = 28,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [origin, set] = useState(10),
    [beat, pulse] = useState(0);
  function heat(i: number) {
    set(i);
    pulse((x) => x + 1);
  }
  const idx = (i: number) =>
    [32, 68, 16, 94, 48, 78, 24, 65, 92, 51, 77, 34, 62][i % 13];

  return (
    <div
      data-craft="heatmap-cell-wave"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.heatwave{display:grid;grid-template-columns:repeat(7,9.8cqw)}.heatwave button{width:9.8cqw;height:9.8cqw;padding:.65cqw}.heatwave i{display:block;width:100%;height:100%;border-radius:1.5cqw;animation-duration:var(--tempo);animation-timing-function:var(--spring)}.heatwave [aria-pressed=true] i{background:var(--ink)!important}@keyframes cell-lift{0%,100%{transform:none}46%{transform:translateY(-2cqw) scale(.83);border-radius:50%}}`}</style>

      <div
        className="heatwave"
        role="group"
        aria-label={cn ? "每周热度" : "Activity by week"}
      >
        {Array.from({ length: 28 }, (_, i) => {
          const d = Math.hypot(
            (i % 7) - (origin % 7),
            Math.floor(i / 7) - Math.floor(origin / 7),
          );
          return (
            <button
              type="button"
              key={i}
              aria-label={
                (cn ? "第 " + (i + 1) + " 天" : "Day " + (i + 1)) +
                ", " +
                idx(i) +
                "%"
              }
              aria-pressed={origin === i}
              tabIndex={origin === i ? 0 : -1}
              onClick={() => heat(i)}
              onKeyDown={(e) => {
                const dx: Record<string, number> = {
                  ArrowLeft: -1,
                  ArrowRight: 1,
                  ArrowUp: -7,
                  ArrowDown: 7,
                };
                if (!Object.hasOwn(dx, e.key)) return;
                e.preventDefault();
                const k = Math.min(27, Math.max(0, i + dx[e.key]));
                heat(k);
                e.currentTarget.parentElement
                  ?.querySelectorAll("button")
                  [k].focus({ preventScroll: true });
              }}
            >
              <i
                key={beat}
                style={{
                  background: `color-mix(in srgb,var(--accent) ${idx(i)}%,var(--paper))`,
                  animationDelay: d * stagger + "ms",
                  animationName: beat ? "cell-lift" : "none",
                }}
              />
            </button>
          );
        })}
      </div>
      <output className="readout">
        {cn ? "第 " + (origin + 1) + " 天" : "Day " + (origin + 1)}　
        {idx(origin)}%
      </output>
    </div>
  );
}
