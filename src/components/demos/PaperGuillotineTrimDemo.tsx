"use client";
import React, { useState } from "react";
import { usePull } from "./wave-input";
export function PaperGuillotineTrimDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 420,
  travel = 18,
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
  const [cut, set] = useState(false);
  const blade = usePull(
    (_, y) => {
      if (Math.abs(y) > 4) set(y > 0);
    },
    () => set((v) => !v),
  );
  return (
    <div
      data-craft="paper-guillotine-trim"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.trimbed{width:59cqw;height:35cqw;position:relative;margin-block:5cqw}.trimsheet,.trimoff{background:var(--paper);position:absolute;inset:0 10cqw 0 0;display:flex;justify-content:center;flex-direction:column;gap:.8cqw;padding:6cqw;border-radius:1cqw 0 0 1cqw;box-shadow:var(--lift-shadow)}.trimsheet b{font-size:7cqw}.trimsheet small{color:var(--sub);font-size:3cqw}
.trimoff{inset:0 0 0 auto;width:10cqw;padding:0;background:var(--surface);transition:transform var(--tempo) var(--settle),opacity var(--tempo)}
.trimknife{position:absolute;left:calc(100% - 15cqw);width:10cqw;height:40cqw;top:-2cqw;transform-origin:50% 0;transform:rotate(-21deg);transition:transform var(--tempo) cubic-bezier(.35,0,.4,1)}.trimknife span{display:block;margin:auto;width:1.3cqw;height:100%;border-radius:2cqw;background:var(--ink)}.trimknife span:after{content:"";position:absolute;inset:auto 3.35cqw 0;height:11cqw;background:var(--accent);border-radius:1cqw}.trimbed[data-cut=true] .trimknife{transform:rotate(0)}.trimbed[data-cut=true] .trimoff{transform:translate(4cqw,var(--fall)) rotate(12deg);opacity:0;transition-delay:calc(.72*var(--tempo))}.trimbed[data-cut=false] .trimknife{transition-delay:calc(.3*var(--tempo))}`}</style>

      <div
        className="trimbed"
        data-cut={cut}
        style={{ "--fall": travel + "cqw" } as React.CSSProperties}
      >
        <div className="trimsheet">
          <b>A4</b>
          <small>210 × 297 mm</small>
        </div>
        <div className="trimoff" />
        <button
          type="button"
          className="trimknife"
          aria-label={cn ? "下压裁刀" : "Lower blade"}
          aria-pressed={cut}
          {...blade.handlers}
        >
          <span />
        </button>
      </div>
      <button
        type="button"
        className="wave-key primary"
        onClick={() => set((v) => !v)}
      >
        {cut
          ? cn
            ? "恢复纸张"
            : "Restore sheet"
          : cn
            ? "裁去出血"
            : "Trim edge"}
      </button>
    </div>
  );
}
