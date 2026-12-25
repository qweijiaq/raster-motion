"use client";
import React, { useState } from "react";
import { usePull } from "./wave-input";
export function ArchitectBlueprintFoldDemo({
  lang = "zh",
  sceneId = "blue",
  duration = 520,
  fold = 72,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  fold?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [open, set] = useState(true);
  const toggle = () => set((x) => !x);
  const plan = usePull((dx) => set(dx > 0), toggle);
  return (
    <div
      data-craft="architect-blueprint-fold"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.blueplan{display:flex;perspective:150cqw;transform-style:preserve-3d;width:72cqw;height:42cqw;isolation:isolate}
.blueleaf{position:relative;display:flex;flex-direction:column;align-items:flex-start;width:24cqw;background-color:var(--blue);color:#fff;background-image:linear-gradient(#fff1 1px,transparent 1px),linear-gradient(90deg,#fff1 1px,transparent 1px);background-size:4cqw 4cqw;box-shadow:inset 0 0 3cqw #0001;transition:transform var(--tempo) var(--settle),filter var(--tempo);padding-block:2cqw}
.blueleaf b{padding-left:3.6cqw;font-weight:530;font-size:2.7cqw;letter-spacing:.06em}
.blueleaf:first-child{transform-origin:right;transform:rotateY(var(--turn));border-radius:1cqw 0 0 1cqw}
.blueleaf:last-child{transform-origin:left;transform:rotateY(calc(-1*var(--turn)));border-radius:0 1cqw 1cqw 0;transition-delay:calc(.25*var(--tempo))}
.blueplan[aria-pressed=false] .blueleaf:first-child{transition-delay:calc(.26*var(--tempo));filter:brightness(1.08);z-index:2}
.blueplan[aria-pressed=false] .blueleaf:last-child{transition-delay:0ms;filter:brightness(.88)}
.blueleaf:after{content:"";position:absolute;inset:0;transform:rotateY(180deg);backface-visibility:hidden;display:grid;place-items:center;background:var(--blue);color:white;font-size:5cqw;font-weight:550}.blueleaf:first-child:after{content:"A—01"}`}</style>

      <button
        type="button"
        className="blueplan"
        {...plan.handlers}
        aria-pressed={open}
        aria-label={cn ? "折叠图纸" : "Fold plan"}
        style={
          {
            "--turn": (open ? 0 : Math.min(177, fold + 99)) + "deg",
            "--blue": sceneId === "blue" ? "#274978" : "#36383c",
          } as React.CSSProperties
        }
      >
        {[0, 1, 2].map((i) => (
          <span key={i} className="blueleaf">
            <svg
              viewBox={`${i * 80} 0 80 115`}
              width="100%"
              height="100%"
              aria-hidden
            >
              <path
                d="M12 104V12H228V104H174V83H120V104Z M63 12V61H12 M63 88V104 M100 12V62H88 M130 12V41H178V12 M195 104V65H228"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
              />
              <path
                d="M63 61a26 26 0 0 1 26 26H63M104 104a16 16 0 0 1 16-16M152 43V80M131 50H173M131 55H173M131 60H173M131 65H173M131 70H173M131 75H173"
                stroke="white"
                opacity=".8"
                fill="none"
              />
            </svg>
            <b>{["A—01", "1 ∶ 50", "02 / 04"][i]}</b>
          </span>
        ))}
      </button>
      <button type="button" className="wave-key primary" onClick={toggle}>
        {open ? (cn ? "折起图纸" : "Fold plan") : cn ? "展开图纸" : "Open plan"}
      </button>
    </div>
  );
}
