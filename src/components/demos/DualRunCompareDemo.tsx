"use client";
import React, { useState } from "react";

export function DualRunCompareDemo({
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

  const values = [
    [92, 57],
    [74, 42],
    [86, 70],
  ][n];
  const options = [
    t("索引", "Index"),
    t("渲染", "Render"),
    t("导出", "Export"),
  ];
  return (
    <div
      data-craft="dual-run-compare"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="dual-run-compare"] .stack:first-child i{background:var(--sub)}'
        }
      </style>
      <section className="surface">
        {values.map((x, i) => (
          <div className="stack" key={i}>
            <div className="row">
              <strong>{i ? t("优化", "Tuned") : t("基准", "Base")}</strong>
              <span>{x} ms</span>
            </div>
            <div className="track">
              <i style={{ transform: "scaleX(" + x / 100 + ")" }} />
            </div>
          </div>
        ))}
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("比较两次执行的时间", "Compare run times")}
        style={
          { "--count": options.length, "--index": n } as React.CSSProperties
        }
      >
        <i aria-hidden />
        {options.map((v, i) => (
          <button
            type="button"
            key={v}
            aria-pressed={n === i}
            onClick={() => setN(i)}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
