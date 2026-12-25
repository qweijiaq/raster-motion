"use client";
import React, { useState } from "react";
export function TooltipArrowSlideDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  travel = 20,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [idx, set] = useState<number | null>(1);
  const id = React.useId();
  const labels = cn ? ["复制", "收藏", "分享"] : ["Copy", "Save", "Share"];
  const tips = cn
    ? ["复制链接", "加入收藏", "分享给朋友"]
    : ["Copy link", "Save item", "Share item"];
  return (
    <div
      data-craft="tooltip-arrow-slide"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.tiptrack{position:relative;display:flex;padding-top:16cqw}.tiptrack span{position:absolute;top:0;white-space:nowrap;font-size:3.1cqw;background:var(--ink);color:var(--paper);border-radius:2cqw;padding:2.6cqw 3cqw;transition:left var(--tempo) var(--spring),translate var(--tempo),opacity .16s}.tiptrack span:after{content:"";position:absolute;bottom:-1cqw;left:50%;translate:-50% 0;rotate:45deg;background:inherit;width:2.6cqw;height:2.6cqw}.tiptrack button{width:21cqw;margin:0 1cqw;font-size:3.6cqw;font-weight:560;background:var(--paper);height:12cqw;border-radius:2.2cqw}`}</style>

      <div
        className="tiptrack"
        onPointerLeave={() => set(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) set(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            set(null);
          }
        }}
      >
        <span
          id={id}
          role="tooltip"
          aria-hidden={idx === null}
          style={{
            left: (idx ?? 1) * 23 + 11.5 + "cqw",
            opacity: idx === null ? 0 : 1,
            translate: `-50% ${idx === null ? travel / 6 : 0}cqw`,
          }}
        >
          {tips[idx ?? 1]}
        </span>
        {labels.map((s, i) => (
          <button
            key={s}
            type="button"
            aria-describedby={idx === i ? id : undefined}
            onFocus={() => set(i)}
            onPointerEnter={() => set(i)}
            onClick={() => set(i)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
