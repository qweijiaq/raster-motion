"use client";
import React, { useState } from "react";

export function ShelfFlowRowDemo({
  lang = "zh",
  sceneId = "light",
  duration = 415,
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
  const labels = [t("结构", "Form"), t("排版", "Type"), t("色彩", "Color")];
  return (
    <div
      data-craft="shelf-flow-row"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="shelf-flow-row"] .display{position:relative;width:76cqw;height:33cqw;display:flex;align-items:center;justify-content:center;perspective:150cqw} [data-craft="shelf-flow-row"] .tile{position:absolute;width:21cqw;height:28cqw;padding:2.5cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:2cqw;box-shadow:var(--lift-shadow);background:var(--paper);font-weight:580;transform-origin:50% 90%;transition:transform var(--move),width var(--move),opacity var(--move)} [data-craft="shelf-flow-row"] .tile:nth-child(2){background:var(--ink);color:var(--paper)} [data-craft="shelf-flow-row"] .tile:nth-child(3){background:#c83423;color:#fff}'
        }
      </style>
      <div className="display">
        {labels.map((l, i) => (
          <div
            key={l}
            className="tile"
            style={{
              width: on ? "21cqw" : "10cqw",
              transform: "translateX(" + (i - 1) * (on ? 23 : 11) + "cqw)",
            }}
          >
            <b>0{i + 1}</b>
            <span style={{ opacity: n, transition: "opacity var(--move)" }}>
              {l}
            </span>
          </div>
        ))}
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("收起", "Fold") : t("展开标题", "Show titles")}
      </button>
    </div>
  );
}
