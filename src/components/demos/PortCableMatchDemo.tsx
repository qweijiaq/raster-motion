"use client";
import React, { useState } from "react";

export function PortCableMatchDemo({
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
      data-craft="port-cable-match"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="port-cable-match"] .scene{position:relative;width:75cqw;height:32cqw;display:flex;align-items:center;justify-content:space-between} [data-craft="port-cable-match"] .node{z-index:1;min-width:20cqw;position:relative;padding:2.8cqw 2cqw;text-align:center;font-weight:560;background:var(--paper);border-radius:2.8cqw;box-shadow:var(--lift-shadow);transition:transform var(--move),opacity var(--move)} [data-craft="port-cable-match"] svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible} [data-craft="port-cable-match"] path{transition:stroke-dashoffset var(--move)}[data-craft="port-cable-match"] .marker{background:#e0311f;position:absolute;top:calc(50% - 1.55cqw);left:20cqw;width:3.1cqw;height:3.1cqw;border-radius:50%;transition:transform var(--move)} [data-craft="port-cable-match"][data-state="1"] .marker{transform:translateX(32cqw)}'
        }
      </style>
      <div className="scene" aria-live="polite">
        <svg viewBox="0 0 300 128" fill="none" aria-hidden>
          <path
            stroke="currentColor"
            opacity=".16"
            strokeWidth="2"
            d="M68 64 H232"
          />
          <path
            stroke="var(--signal-ink)"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={on ? 0 : 1}
            d="M68 64 H232"
          />
        </svg>
        <div className="node">{t("输出", "Out")}</div>
        <div className="node">{t("输入", "In")}</div>
        <span className="marker" aria-hidden />
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("断开", "Disconnect") : t("连接", "Connect")}
      </button>
    </div>
  );
}
