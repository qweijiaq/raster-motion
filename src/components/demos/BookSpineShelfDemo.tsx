"use client";
import React, { useState } from "react";
export function BookSpineShelfDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  pull = 14,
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
  const [pick, set] = useState(1);
  const titles = cn
    ? ["网格系统", "文字设计", "版式研究", "色彩理论", "视觉秩序"]
    : ["Grid Systems", "Type", "Layouts", "Color", "Order"];
  return (
    <div
      data-craft="book-spine-shelf"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.typecase{display:flex;align-items:flex-end;gap:.55cqw;padding:8cqw 2cqw .8cqw;box-shadow:0 .85cqw 0 var(--ink)}
.typebook{background:var(--ink);color:var(--paper);border-radius:.85cqw;box-shadow:inset .5cqw 0 .9cqw #fff3,inset -.55cqw 0 1.2cqw #0002;display:flex;align-items:center;justify-content:space-between;flex-direction:column;padding:2.8cqw 0;transition:transform var(--tempo) var(--snap),background-color var(--tempo),color var(--tempo)}
.typebook:nth-child(odd){background:var(--paper);color:var(--ink)}.typebook[aria-pressed=true]{background:#cc301e;color:white}.typebook span{writing-mode:vertical-rl;font-size:3cqw;font-weight:570;white-space:nowrap}.typebook b{font-size:2.5cqw;opacity:.8}`}</style>

      <div className="typecase">
        {titles.map((name, i) => (
          <button
            type="button"
            key={name}
            className="typebook"
            aria-pressed={pick === i}
            onClick={() => set(pick === i ? -1 : i)}
            style={{
              height: [34, 39, 36, 38, 32][i] + "cqw",
              width: (i === 2 ? 13 : 10) + "cqw",
              transform: pick === i ? `translateY(-${pull * 0.42}cqw)` : "none",
            }}
          >
            <b>0{i + 1}</b>
            <span>{name}</span>
          </button>
        ))}
      </div>
      <output className="readout">
        {titles[pick] ?? (cn ? "抽出一本" : "Pick a volume")}
      </output>
    </div>
  );
}
