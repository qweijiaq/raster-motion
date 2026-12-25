"use client";
import React, { useState } from "react";

export function ClozeRecallGapsDemo({
  lang = "zh",
  sceneId = "light",
  duration = 370,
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

  const rows = [
    t("基线", "Baseline"),
    t("留白", "Space"),
    t("对比", "Contrast"),
  ];
  return (
    <div
      data-craft="cloze-recall-gaps"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        {rows.map((x, i) => (
          <div className="row" key={x}>
            <button
              type="button"
              aria-label={n & (1 << i) ? x : t("填空", "Gap ") + (i + 1)}
              aria-pressed={!!(n & (1 << i))}
              style={{ width: "22cqw" }}
              onClick={() => setN(n ^ (1 << i))}
            >
              <span key={n & (1 << i)} className="appear">
                {n & (1 << i) ? x : "___"}
              </span>
            </button>
            <span>
              {
                [
                  t("让文字对齐", "aligns type"),
                  t("留出呼吸", "lets it breathe"),
                  t("建立层次", "sets hierarchy"),
                ][i]
              }
            </span>
          </div>
        ))}
      </section>
      <button
        type="button"
        className="action"
        onClick={() => setN(n === 7 ? 0 : 7)}
      >
        {n === 7 ? t("重新练习", "Reset") : t("全部揭晓", "Show all")}
      </button>
    </div>
  );
}
