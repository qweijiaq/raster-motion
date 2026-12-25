"use client";
import React, { useState } from "react";

export function PairedPaperCompareDemo({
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
  const labels = [t("初稿", "First"), t("改稿", "Edit"), t("定稿", "Final")];
  return (
    <div
      data-craft="paired-paper-compare"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="paired-paper-compare"] .display{position:relative;width:76cqw;height:33cqw;display:flex;align-items:center;justify-content:center;perspective:150cqw} [data-craft="paired-paper-compare"] .tile{position:absolute;width:21cqw;height:28cqw;padding:2.5cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:2cqw;box-shadow:var(--lift-shadow);background:var(--paper);font-weight:580;transform-origin:50% 90%;transition:transform var(--move),width var(--move),opacity var(--move)} [data-craft="paired-paper-compare"] .tile:nth-child(2){background:var(--ink);color:var(--paper)} [data-craft="paired-paper-compare"] .tile:nth-child(3){background:#c83423;color:#fff}'
        }
      </style>
      <div className="display">
        {labels.map((l, i) => (
          <div
            className="tile"
            key={l}
            style={{
              zIndex: 3 - i,
              opacity: 1,
              transform: on
                ? "translateX(" + (i - (labels.length - 1) / 2) * 24 + "cqw)"
                : "translateX(" +
                  (i - (labels.length - 1) / 2) * 4 +
                  "cqw) rotate(" +
                  (i - 1) * 7 +
                  "deg)",
            }}
          >
            <strong>{l}</strong>
            <span style={{ fontSize: 4 + i * 1.6 + "cqw" }}>Aa</span>
          </div>
        ))}
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("叠放", "Stack") : t("并排比较", "Compare")}
      </button>
    </div>
  );
}
