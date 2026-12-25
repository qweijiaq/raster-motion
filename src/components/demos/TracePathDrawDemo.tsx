"use client";
import React, { useState } from "react";

export function TracePathDrawDemo({
  lang = "zh",
  sceneId = "light",
  duration = 490,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const [n, setN] = useState(0);
  const on = n === 1;

  return (
    <div
      data-craft="trace-path-draw"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="trace-path-draw"] .scene{position:relative;width:75cqw;height:32cqw;display:flex;align-items:center;justify-content:space-between} [data-craft="trace-path-draw"] .node{z-index:1;min-width:20cqw;position:relative;padding:2.8cqw 2cqw;text-align:center;font-weight:560;background:var(--paper);border-radius:2.8cqw;box-shadow:var(--lift-shadow);transition:transform var(--move),opacity var(--move)} [data-craft="trace-path-draw"] svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible} [data-craft="trace-path-draw"] path{transition:stroke-dashoffset var(--move)}'
        }
      </style>
      <div className="scene" aria-live="polite">
        <svg viewBox="0 0 300 128" fill="none" aria-hidden>
          <path
            stroke="currentColor"
            opacity=".16"
            strokeWidth="2"
            d="M68 64 Q150 -10 232 64"
          />
          <path
            stroke="var(--signal-ink)"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={on ? 0 : 1}
            d="M68 64 Q150 -10 232 64"
          />
        </svg>
        <div className="node">{"A"}</div>
        <div className="node">{"B"}</div>
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("擦除", "Erase") : t("描出路径", "Trace")}
      </button>
    </div>
  );
}
