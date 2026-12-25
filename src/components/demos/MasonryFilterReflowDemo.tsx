"use client";
import React, { useState } from "react";
export function MasonryFilterReflowDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  gap = 2,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  gap?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [filter, set] = useState(0);
  const names = cn ? ["全部", "横版", "竖版"] : ["All", "Wide", "Tall"];
  const sizes = [12, 21, 15, 19, 10, 13, 10];
  const cols = filter ? 2 : 3;
  const space = Math.min(gap, 2.4);
  const heights = Array<number>(cols).fill(0);
  const layout = sizes.map((h, i) => {
    const active = !filter || (filter === 1 ? h < 19 : h >= 19);
    const col = heights.indexOf(Math.min(...heights));
    const y = heights[col];
    if (active) heights[col] += h + space;
    return { active, y, left: col * (20 + space) };
  });
  return (
    <div
      data-craft="masonry-filter-reflow"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.offsetmosaic{height:47cqw;position:relative;transition:width var(--tempo) var(--settle)}.offsetmosaic i{position:absolute;top:0;left:0;font:600 3.3cqw/1 sans-serif;width:20cqw;background:var(--paper);color:var(--ink);padding:2.6cqw;border-radius:1.8cqw;transition:transform var(--tempo) var(--settle),opacity calc(.68*var(--tempo))}.offsetmosaic i:nth-child(3n+2){background:var(--ink);color:var(--paper)}.offsetmosaic i:nth-child(3){background:#cc301e;color:white}`}</style>

      <div
        className="offsetmosaic"
        style={{ width: cols * 20 + (cols - 1) * space + "cqw" }}
      >
        {layout.map(({ active, y, left }, i) => (
          <i
            key={i}
            aria-hidden={!active}
            style={{
              height: sizes[i] + "cqw",
              opacity: active ? 1 : 0,
              transform: `translate(${left}cqw,${y}cqw) scale(${active ? 1 : 0.7})`,
            }}
          >
            0{i + 1}
          </i>
        ))}
      </div>
      <div className="wave-row">
        {names.map((s, i) => (
          <button
            type="button"
            className="wave-key"
            aria-pressed={filter === i}
            key={s}
            onClick={() => set(i)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
