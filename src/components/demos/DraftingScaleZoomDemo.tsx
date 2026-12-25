"use client";
import React, { useState } from "react";
import { dragAxis } from "./wave-input";
export function DraftingScaleZoomDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  zoom = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  zoom?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [idx, set] = useState(1);
  const ratios = [100, 50, 20];
  const spacing = ([2, 3, 5][idx] * zoom) / 10;
  return (
    <div
      data-craft="drafting-scale-zoom"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.scaleproof{width:72cqw;height:34cqw;padding:5cqw;overflow:hidden;position:relative}.scaleproof span{position:absolute;bottom:0;transition:left var(--tempo) var(--settle);width:.5cqw;translate:-50% 0}`}</style>

      <div
        className="plate scaleproof"
        {...dragAxis(cn ? "比例尺" : "Scale", idx, 0, 2, set)}
        aria-valuetext={"1 : " + ratios[idx]}
      >
        <b className="readout">1 ∶ {ratios[idx]}</b>
        {Array.from({ length: 29 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `calc(50% + ${(i - 14) * spacing}cqw)`,
              height: i === 14 ? "17cqw" : (i - 14) % 5 ? "5cqw" : "10cqw",
              background: i === 14 ? "var(--accent)" : "var(--ink)",
            }}
          />
        ))}
      </div>
      <div className="wave-row">
        {ratios.map((r, i) => (
          <button
            type="button"
            key={r}
            className="wave-key"
            onClick={() => set(i)}
            aria-pressed={idx === i}
          >
            1 ∶ {r}
          </button>
        ))}
      </div>
    </div>
  );
}
