"use client";
import React, { useState } from "react";

export function MarginShelfSlideDemo({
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
  const labels = [t("书签", "Marks"), t("参考", "Refs"), t("草稿", "Drafts")];
  return (
    <div
      data-craft="margin-shelf-slide"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="margin-shelf-slide"] .display{position:relative;width:76cqw;height:33cqw;display:flex;align-items:center;justify-content:center;perspective:150cqw} [data-craft="margin-shelf-slide"] .tile{position:absolute;width:21cqw;height:28cqw;padding:2.5cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:2cqw;box-shadow:var(--lift-shadow);background:var(--paper);font-weight:580;transform-origin:50% 90%;transition:transform var(--move),width var(--move),opacity var(--move)} [data-craft="margin-shelf-slide"] .tile:nth-child(2){background:var(--ink);color:var(--paper)} [data-craft="margin-shelf-slide"] .tile:nth-child(3){background:#c83423;color:#fff}'
        }
      </style>
      <div className="display">
        <div
          className="tile"
          style={{
            width: "42cqw",
            transform: on ? "translateX(-15cqw)" : "none",
          }}
        >
          <span className="digits">62%</span>
          {t("阅读进度", "Reading")}
        </div>
        <div
          className="stack float"
          style={{
            right: "7cqw",
            opacity: n,
            transform: on ? "none" : "translateX(-8cqw)",
          }}
        >
          {labels.map((l) => (
            <b key={l}>{l}</b>
          ))}
        </div>
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("隐藏侧栏", "Hide") : t("展开侧栏", "Open")}
      </button>
    </div>
  );
}
