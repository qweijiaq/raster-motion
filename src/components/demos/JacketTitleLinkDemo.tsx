"use client";
import React, { useState } from "react";

export function JacketTitleLinkDemo({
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

  const labels = [t("网格", "Grid"), t("铅字", "Type"), t("留白", "Space")];
  return (
    <div
      data-craft="jacket-title-link"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="jacket-title-link"] .display{position:relative;width:76cqw;height:33cqw;display:flex;align-items:center;justify-content:center;perspective:150cqw} [data-craft="jacket-title-link"] .tile{position:absolute;width:21cqw;height:28cqw;padding:2.5cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:2cqw;box-shadow:var(--lift-shadow);background:var(--paper);font-weight:580;transform-origin:50% 90%;transition:transform var(--move),width var(--move),opacity var(--move)} [data-craft="jacket-title-link"] .tile:nth-child(2){background:var(--ink);color:var(--paper)} [data-craft="jacket-title-link"] .tile:nth-child(3){background:#c83423;color:#fff}'
        }
      </style>
      <div className="display">
        <section className="row">
          <div className="stack">
            {labels.map((l, i) => (
              <button
                type="button"
                aria-pressed={i === n}
                className={i === n ? "action" : ""}
                key={i}
                onClick={() => setN(i)}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="surface stack" style={{ width: "34cqw" }}>
            <span key={n} className="digits appear">
              0{n + 1}
            </span>
            <strong>
              {
                [
                  t("栏与栏之间", "Columns"),
                  t("字的重量", "Weight"),
                  t("页面边缘", "Margins"),
                ][n]
              }
            </strong>
          </div>
        </section>
      </div>
    </div>
  );
}
