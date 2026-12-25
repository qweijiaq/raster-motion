"use client";
import React, { useState } from "react";

export function PathReverseFlowDemo({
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
      data-craft="path-reverse-flow"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
 [data-craft="path-reverse-flow"] .scene{position:relative;width:76cqw;height:34cqw;display:flex;align-items:center;justify-content:space-between}
 [data-craft="path-reverse-flow"] .node{z-index:1;min-width:19cqw;padding:2.8cqw 2cqw;text-align:center;font-weight:560;background:var(--paper);border-radius:2.8cqw;box-shadow:var(--lift-shadow)}
 [data-craft="path-reverse-flow"] svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
 [data-craft="path-reverse-flow"] path{transition:stroke-dashoffset var(--move)}
 `}</style>
      <div className="scene">
        <svg viewBox="0 0 300 128" fill="none" aria-hidden>
          <path
            stroke="currentColor"
            opacity=".24"
            strokeWidth="3"
            d="M74 64 C130 2 170 126 226 64"
          />
          <path
            stroke="var(--signal-ink)"
            strokeLinecap="round"
            strokeWidth="14"
            pathLength="100"
            strokeDasharray="1 106"
            strokeDashoffset={on ? -8 : -91}
            d="M74 64 C130 2 170 126 226 64"
          />
        </svg>
        <div className="node">{t("起点", "Start")}</div>
        <div className="node">{t("终点", "End")}</div>
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("正向导览 →", "Forward →") : t("← 反向回溯", "← Reverse")}
      </button>
    </div>
  );
}
