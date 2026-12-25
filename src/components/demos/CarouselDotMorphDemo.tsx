"use client";
import React, { useState } from "react";
import { usePull } from "./wave-input";
export function CarouselDotMorphDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  width = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  width?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [idx, set] = useState(0);
  const [direction, dir] = useState(1);
  const words = cn
    ? ["圆", "方", "角", "弧"]
    : ["Circle", "Square", "Angle", "Arc"];
  function go(by: number) {
    dir(Math.sign(by));
    set((i) => (i + by + 4) % 4);
  }
  const swipe = usePull(
    (dx) => {
      if (Math.abs(dx) > 5) go(dx < 0 ? 1 : -1);
    },
    () => go(1),
  );
  return (
    <div
      data-craft="carousel-dot-morph"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.shapeview{width:62cqw;height:36cqw;display:grid;place-items:center;overflow:hidden}.shapeview span{display:grid;justify-items:center;gap:2.5cqw;font-size:3.4cqw;font-weight:580;animation:show-shape var(--tempo) var(--settle)}.shapeview i{width:14cqw;height:14cqw;background:var(--accent);border-radius:50%}.shapeview span[data-idx="1"] i{border-radius:.6cqw;background:var(--ink)}.shapeview span[data-idx="2"] i{border-radius:0;clip-path:polygon(50% 0%,100% 100%,0% 100%)}.shapeview span[data-idx="3"] i{border-radius:100% 0 0;background:var(--ink)}.shapeindex{display:flex}.shapeindex button{height:10cqw;display:grid;place-items:center;transition:width var(--tempo) var(--settle)}.shapeindex i{width:3cqw;height:3cqw;background:#96969b;border-radius:3cqw}.shapeindex [aria-pressed=true] i{width:80%;background:var(--accent)}@keyframes show-shape{from{opacity:.2;transform:translateX(var(--shift))}}`}</style>

      <button
        type="button"
        aria-label={cn ? "切换图形" : "Change shape"}
        className="plate shapeview"
        {...swipe.handlers}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            go(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <span
          key={idx}
          data-idx={idx}
          style={
            {
              "--shift": direction * 34 + "cqw",
              translate: swipe.delta.x * 0.4 + "px 0",
            } as React.CSSProperties
          }
        >
          <i />
          {words[idx]}
        </span>
      </button>
      <div className="shapeindex">
        {words.map((s, i) => (
          <button
            type="button"
            aria-label={s}
            key={s}
            aria-pressed={idx === i}
            onClick={() => go(i - idx)}
            style={{ width: (idx === i ? width + 6 : 9) + "cqw" }}
          >
            <i />
          </button>
        ))}
      </div>
    </div>
  );
}
