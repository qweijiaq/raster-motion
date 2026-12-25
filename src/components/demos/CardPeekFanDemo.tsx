"use client";
import React, { useState } from "react";
import { usePull } from "./wave-input";
export function CardPeekFanDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  spread = 18,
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
  const [open, set] = useState(true);
  const fan = usePull(
    (dx) => set(dx > 0),
    () => set((v) => !v),
  );
  const words = cn ? ["网格", "字形", "动效"] : ["Grid", "Type", "Motion"];
  return (
    <div
      data-craft="card-peek-fan"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.minifan{width:82cqw;height:46cqw;display:grid;place-items:center;position:relative}.minifan span{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;padding:3.4cqw;position:absolute;width:28cqw;height:38cqw;transform-origin:center bottom;border-radius:2cqw;box-shadow:0 1.5cqw 3cqw #0002;transition:transform var(--tempo) var(--spring)}.minifan small{font-size:3.15cqw}.minifan b{font-size:4cqw;font-weight:580;letter-spacing:-.03em}`}</style>

      <button
        className="minifan"
        type="button"
        {...fan.handlers}
        aria-expanded={open}
        aria-label={cn ? "预览卡组" : "Preview stack"}
      >
        {words.map((s, i) => (
          <span
            key={i}
            style={{
              transform: `translateX(${(i - 1) * (open ? spread : 0)}cqw) rotate(${(i - 1) * (open ? 10 : 0)}deg) translateY(${!open ? (2 - i) * -1.75 : i === 1 ? -2 : 0}cqw)`,
              background: ["#39393f", "#fbfaf6", "#ce321f"][i],
              color: i === 1 ? "#202024" : "white",
            }}
          >
            <small>0{i + 1}</small>
            <b>{s}</b>
          </span>
        ))}
      </button>
      <div className="wave-hint">
        {open
          ? cn
            ? "向左合拢"
            : "Sweep left to stack"
          : cn
            ? "向右展开"
            : "Sweep right to fan"}
      </div>
    </div>
  );
}
