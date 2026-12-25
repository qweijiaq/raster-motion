"use client";
import React, { useState } from "react";

export function ResultReturnBackDemo({
  lang = "zh",
  sceneId = "light",
  duration = 465,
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

  return (
    <div
      data-craft="result-return-back"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="result-return-back"][data-state="0"] .reader:first-child{animation:back-result 1.1s ease-out}@keyframes back-result{40%{color:var(--signal-ink)}}'
        }
      </style>
      <section className="surface" style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            gap: "10cqw",
            transform: on ? "translateX(calc(-100% - 10cqw))" : "none",
            transition: "transform var(--move)",
          }}
        >
          <div className="reader" aria-hidden={on} style={{ flex: "0 0 100%" }}>
            {t("02　字重对比", "02　Font weight")}
          </div>
          <div
            className="reader"
            aria-hidden={!on}
            style={{ flex: "0 0 100%" }}
          >
            {t("常规字重 400，粗体 700。", "Regular 400, bold 700.")}
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("返回列表", "Back") : t("打开结果", "Open")}
      </button>
    </div>
  );
}
