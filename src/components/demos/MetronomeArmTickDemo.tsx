"use client";
import React, { useState } from "react";
export function MetronomeArmTickDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 420,
  angle = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [side, setSide] = useState(1);
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  return (
    <div
      className="rm-mat"
      data-craft="metronome-arm-tick"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-mat{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-mat,.rm-mat[data-dark='true']){background:#111112}.mat-body{position:relative;width:24cqw;height:30cqw;background:#18181B;clip-path:polygon(24% 0,76% 0,100% 100%,0 100%);border-radius:1.4cqw;display:flex;justify-content:center}.mat-arm{position:absolute;bottom:4cqw;width:1.1cqw;height:24cqw;background:#D4D4D8;border-radius:99px;transform-origin:50% 100%;transition:transform var(--ms) cubic-bezier(.34,1.2,.64,1)}.mat-wt{position:absolute;top:5cqw;left:-1.9cqw;width:4.9cqw;height:3.6cqw;border-radius:.8cqw;background:#E0311F}.mat-btn{appearance:none;border:0;background:#E0311F;color:#fff;padding:1.1cqw 3.4cqw;border-radius:99px;font-size:2.1cqw;font-weight:620;cursor:pointer}"
        }
      </style>
      <div className="mat-body">
        <div
          className="mat-arm"
          style={{ transform: `rotate(${side * angle}deg)` }}
        >
          <span className="mat-wt" />
        </div>
      </div>
      <button
        type="button"
        className="mat-btn"
        onClick={() => setSide((s) => -s)}
      >
        {lang === "zh" ? "切换节拍" : "Tick"}
      </button>
    </div>
  );
}
