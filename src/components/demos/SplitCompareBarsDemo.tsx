"use client";
import React, { useState } from "react";
import { dragAxis } from "./wave-input";
export function SplitCompareBarsDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  width = 62,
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
  const [a, set] = useState(width);
  const choices = [30, 50, 74];
  return (
    <div
      data-craft="split-compare-bars"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.splitview{width:72cqw;position:relative;padding:2cqw 0}.splitview div{display:flex;justify-content:space-between;font-size:4.2cqw}.splitview b:first-child{color:var(--signal-ink)}.splitview span{display:block;position:relative;background:var(--ink);height:10cqw;border-radius:2.1cqw;margin-top:4cqw}.splitview i{display:block;height:100%;border-radius:2.1cqw;background:var(--accent);width:var(--a);transition:width var(--tempo) var(--settle)}.splitview span:after{position:absolute;content:"";top:-1cqw;left:var(--a);translate:-50% 0;height:12cqw;width:2cqw;border-radius:2cqw;background:var(--paper);transition:left var(--tempo) var(--settle);box-shadow:0 .55cqw 1cqw #0003}.splitview[data-grab] span:after{transition:none}`}</style>

      <div
        className="splitview"
        {...dragAxis(cn ? "方案 A 占比" : "Share A", a, 0, 100, set)}
        aria-valuetext={"A " + a + "%, B " + (100 - a) + "%"}
      >
        <div>
          <b>A　{a}%</b>
          <b>{100 - a}%　B</b>
        </div>
        <span style={{ "--a": a + "%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
      <div className="wave-row">
        {choices.map((n) => (
          <button
            type="button"
            className="wave-key"
            key={n}
            aria-pressed={a === n}
            onClick={() => set(n)}
          >
            {n} / {100 - n}
          </button>
        ))}
      </div>
    </div>
  );
}
