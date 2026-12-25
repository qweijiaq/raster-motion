"use client";
import React, { useState } from "react";

export function QuoteBookPullDemo({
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
    t("空白也有节奏。", "Space has rhythm."),
    t("排版笔记", "Type notes"),
  ];
  return (
    <div
      data-craft="quote-book-pull"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="quote-book-pull"] .display{position:relative;width:76cqw;height:33cqw;display:flex;align-items:center;justify-content:center;perspective:150cqw} [data-craft="quote-book-pull"] .tile{position:absolute;width:21cqw;height:28cqw;padding:2.5cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:2cqw;box-shadow:var(--lift-shadow);background:var(--paper);font-weight:580;transform-origin:50% 90%;transition:transform var(--move),width var(--move),opacity var(--move)} [data-craft="quote-book-pull"] .tile:nth-child(2){background:var(--ink);color:var(--paper)} [data-craft="quote-book-pull"] .tile:nth-child(3){background:#c83423;color:#fff}'
        }
      </style>
      <div className="display">
        <section
          className="surface"
          style={{
            zIndex: 1,
            transform: on ? "translateY(-5cqw)" : "none",
            transition: "transform var(--move)",
          }}
        >
          <strong className="reader">{labels[0]}</strong>
        </section>
        <span
          className="float"
          style={{ opacity: n, transform: on ? "translateY(10cqw)" : "none" }}
        >
          {labels[1]}　P.18
        </span>
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("放回", "Return") : t("查看出处", "Show source")}
      </button>
    </div>
  );
}
