"use client";
import React, { useState } from "react";
export function StampPerforationSheetDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  lift = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [gone, set] = useState<number[]>([]);
  const toggle = (i: number) =>
    set((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]));
  return (
    <div
      data-craft="stamp-perforation-sheet"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.perfbook{display:grid;grid-template-columns:repeat(3,17cqw);gap:.48cqw;background:var(--surface);padding:1.6cqw;border-radius:1.4cqw;perspective:100cqw}.perfbook button{height:20cqw;position:relative}.perfbook span{display:grid;place-items:center;padding:2cqw 0 1.2cqw;background:white;color:#19191b;width:100%;height:100%;font-weight:650;font-size:2.5cqw;mask:radial-gradient(circle at .5cqw .5cqw,transparent .51cqw,#000 .55cqw) -.5cqw -.5cqw / 2cqw 2cqw,linear-gradient(#000 0 0) center / 94% 94% no-repeat;transition:opacity var(--tempo),transform var(--tempo) var(--settle);transform-origin:top left}.perfbook i{width:11cqw;height:11cqw}.perfbook [aria-pressed=true] span{opacity:0;transform:translateY(calc(-1 * var(--peel))) rotateX(45deg) rotate(-9deg)}.perfbook [aria-pressed=true]:after{content:"+";font-size:5cqw;position:absolute;inset:0;display:grid;place-items:center;color:var(--sub)}`}</style>

      <div
        className="perfbook"
        style={{ "--peel": lift + "cqw" } as React.CSSProperties}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <button
            type="button"
            key={i}
            onClick={() => toggle(i)}
            aria-label={(cn ? "邮票 " : "Stamp ") + (i + 1)}
            aria-pressed={gone.includes(i)}
          >
            <span>
              <i
                style={{
                  borderRadius: i % 2 ? "50%" : "0",
                  transform: `rotate(${i * 45}deg) scale(.77)`,
                  background: i % 3 ? "#222225" : "#d73820",
                }}
              />{" "}
              CH　0{i + 1}
            </span>
          </button>
        ))}
      </div>
      <div className="wave-row">
        <output className="readout">{gone.length} / 6</output>
        <button
          type="button"
          disabled={!gone.length}
          className="wave-key"
          onClick={() => set([])}
        >
          {cn ? "补齐" : "Restore"}
        </button>
      </div>
    </div>
  );
}
