"use client";
import React, { useState } from "react";

export function ReadingDeskSpreadDemo({
  lang = "zh",
  sceneId = "light",
  duration = 540,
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
  const labels = ["08", "09"];
  return (
    <div
      data-craft="reading-desk-spread"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="reading-desk-spread"] .display{position:relative;width:76cqw;height:33cqw;display:flex;align-items:center;justify-content:center;perspective:150cqw} [data-craft="reading-desk-spread"] .tile{position:absolute;width:21cqw;height:28cqw;padding:2.5cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:2cqw;box-shadow:var(--lift-shadow);background:var(--paper);font-weight:580;transform-origin:50% 90%;transition:transform var(--move),width var(--move),opacity var(--move)} [data-craft="reading-desk-spread"] .tile:nth-child(2){background:var(--ink);color:var(--paper)} [data-craft="reading-desk-spread"] .tile:nth-child(3){background:#c83423;color:#fff}[data-craft="reading-desk-spread"] .spread{width:26cqw;height:34cqw;position:relative;transform-style:preserve-3d;transition:transform var(--move)} [data-craft="reading-desk-spread"] .leaf,[data-craft="reading-desk-spread"] .front,[data-craft="reading-desk-spread"] .back{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;background:var(--paper);padding:3cqw;box-shadow:var(--lift-shadow);border-radius:.6cqw 1.6cqw 1.6cqw .6cqw} [data-craft="reading-desk-spread"] .leaf span{font-size:9cqw}[data-craft="reading-desk-spread"] .turn{background:none;box-shadow:none;transform-origin:left;transform-style:preserve-3d;transition:transform var(--move)}[data-craft="reading-desk-spread"] .front,[data-craft="reading-desk-spread"] .back{backface-visibility:hidden}[data-craft="reading-desk-spread"] .back{transform:rotateY(180deg);border-radius:1.6cqw .6cqw .6cqw 1.6cqw}[data-craft="reading-desk-spread"] .front{background:var(--ink);color:var(--paper);font-size:6cqw}'
        }
      </style>
      <div className="display">
        <div
          className="spread"
          style={{ transform: on ? "translateX(13cqw)" : "none" }}
        >
          <div className="leaf">
            {labels[1]}
            <span>Ag</span>
          </div>
          <div
            className="leaf turn"
            style={{ transform: on ? "rotateY(-180deg)" : "rotateY(0deg)" }}
          >
            <div className="front">08</div>
            <div className="back">
              {labels[0]}
              <span>Aa</span>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("单页", "Single") : t("展开双页", "Open spread")}
      </button>
    </div>
  );
}
