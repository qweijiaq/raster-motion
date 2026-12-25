"use client";
import React, { useState } from "react";

export function ImageBatchStackDemo({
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
  const labels = ["01", "02", "03"];
  return (
    <div
      data-craft="image-batch-stack"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="image-batch-stack"] .display{position:relative;width:76cqw;height:33cqw;display:flex;align-items:center;justify-content:center;perspective:150cqw} [data-craft="image-batch-stack"] .tile{position:absolute;width:21cqw;height:28cqw;padding:2.5cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:2cqw;box-shadow:var(--lift-shadow);background:var(--paper);font-weight:580;transform-origin:50% 90%;transition:transform var(--move),width var(--move),opacity var(--move)} [data-craft="image-batch-stack"] .tile:nth-child(2){background:var(--ink);color:var(--paper)} [data-craft="image-batch-stack"] .tile:nth-child(3){background:#c83423;color:#fff}'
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
            <svg viewBox="0 0 60 42" aria-hidden>
              <path
                d={"M0 42 L" + (14 + 12 * i) + " 5 L60 42Z"}
                fill="currentColor"
              />
            </svg>
          </div>
        ))}
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("收好", "Stack") : t("展开三张", "Spread three")}
      </button>
    </div>
  );
}
