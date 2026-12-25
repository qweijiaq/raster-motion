"use client";
import React, { useState } from "react";

export function RelationOrbitCardDemo({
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
  const labels = [
    t("引用", "Source"),
    t("本文", "Article"),
    t("反链", "Links"),
  ];
  return (
    <div
      data-craft="relation-orbit-card"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="relation-orbit-card"] .display{position:relative;width:76cqw;height:33cqw;display:flex;align-items:center;justify-content:center;perspective:150cqw} [data-craft="relation-orbit-card"] .tile{position:absolute;width:21cqw;height:28cqw;padding:2.5cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:2cqw;box-shadow:var(--lift-shadow);background:var(--paper);font-weight:580;transform-origin:50% 90%;transition:transform var(--move),width var(--move),opacity var(--move)} [data-craft="relation-orbit-card"] .tile:nth-child(2){background:var(--ink);color:var(--paper)} [data-craft="relation-orbit-card"] .tile:nth-child(3){background:#c83423;color:#fff}[data-craft="relation-orbit-card"] .tile{height:13cqw;justify-content:center;align-items:center;border-radius:8cqw}[data-craft="relation-orbit-card"] .tile:nth-child(3){background:var(--paper);color:var(--ink)}[data-craft="relation-orbit-card"] .display:before{content:"";width:50cqw;height:.48cqw;background:var(--sub);opacity:.28;transform:scaleX(.35);transition:transform var(--move)}[data-craft="relation-orbit-card"][data-state="1"] .display:before{transform:none}'
        }
      </style>
      <div className="display">
        {labels.map((l, i) => (
          <div
            key={l}
            className="tile"
            style={{
              opacity: i === 1 || on ? 1 : 0.42,
              zIndex: i === 1 ? 2 : 1,
              transform:
                "translate(" +
                (i - 1) * (on ? 26 : 8) +
                "cqw," +
                (i === 1 ? 0 : on ? 8 : -3) +
                "cqw)",
            }}
          >
            {l}
          </div>
        ))}
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("收拢", "Collapse") : t("展开关系", "Expand")}
      </button>
    </div>
  );
}
