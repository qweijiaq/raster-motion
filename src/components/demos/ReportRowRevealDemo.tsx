"use client";
import React, { useState } from "react";

export function ReportRowRevealDemo({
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
  const on = n === 1;
  const rows = [
    t("一月　28 篇", "January　28"),
    t("二月　24 篇", "February　24"),
    t("三月　32 篇", "March　32"),
  ];
  return (
    <div
      data-craft="report-row-reveal"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="report-row-reveal"] .line{padding-block:1.65cqw;color:var(--sub);transition:opacity var(--move),transform var(--move)}'
        }
      </style>
      <section className="surface">
        <button
          type="button"
          aria-label={t("展开季度数据", "Inspect this quarter")}
          aria-expanded={on}
          className="row"
          style={{ background: "transparent", padding: 0 }}
          onClick={() => setN(1 - n)}
        >
          <strong>{t("本季　84 篇", "84 this quarter")}</strong>
          <span className="accent" style={{ fontSize: "4.8cqw" }}>
            {on ? "−" : "+"}
          </span>
        </button>
        <div className="fold" data-show={on} inert={!on}>
          <div>
            {rows.map((v, i) => (
              <div
                className="line"
                key={i}
                style={{
                  opacity: n,
                  transform: on ? "none" : "translateY(-1.6cqw)",
                  transitionDelay: on ? ms * i * 0.15 + "ms" : "0ms",
                }}
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
