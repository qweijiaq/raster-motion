"use client";
import React, { useState } from "react";

export function GraphIslandClusterDemo({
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
  const labels = ["A1", "B1", "A2", "B2", "A3", "B3"];
  return (
    <div
      data-craft="graph-island-cluster"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="graph-island-cluster"] .display{position:relative;width:76cqw;height:33cqw;display:flex;align-items:center;justify-content:center;perspective:150cqw} [data-craft="graph-island-cluster"] .tile{position:absolute;width:21cqw;height:28cqw;padding:2.5cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:2cqw;box-shadow:var(--lift-shadow);background:var(--paper);font-weight:580;transform-origin:50% 90%;transition:transform var(--move),width var(--move),opacity var(--move)} [data-craft="graph-island-cluster"] .tile:nth-child(2){background:var(--ink);color:var(--paper)} [data-craft="graph-island-cluster"] .tile:nth-child(3){background:#c83423;color:#fff}[data-craft="graph-island-cluster"] .tile{width:10cqw;height:10cqw;border-radius:50%;align-items:center;justify-content:center}'
        }
      </style>
      <div className="display">
        {labels.map((l, i) => (
          <div
            className="tile"
            key={i}
            style={{
              background: i % 2 ? "var(--ink)" : "var(--paper)",
              color: i % 2 ? "var(--paper)" : "var(--ink)",
              transform:
                "translate(" +
                (on
                  ? (i % 2 ? 17 : -17) + (Math.floor(i / 2) - 1) * 10
                  : (i - 2.5) * 12) +
                "cqw," +
                (on ? (i < 2 || i > 3 ? 5 : -5) : i % 2 ? 7 : -7) +
                "cqw)",
            }}
          >
            {l}
          </div>
        ))}
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("散开", "Scatter") : t("聚类", "Cluster")}
      </button>
    </div>
  );
}
