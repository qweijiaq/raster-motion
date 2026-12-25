"use client";
import React, { useState } from "react";

export function EvidenceFoldCardDemo({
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
    t("原始值　800 ms", "Before　800 ms"),
    t("优化后　600 ms", "After　600 ms"),
    t("测量次数　10 次", "10 samples"),
  ];
  return (
    <div
      data-craft="evidence-fold-card"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="evidence-fold-card"] .line{padding-block:1.65cqw;color:var(--sub);transition:opacity var(--move),transform var(--move)}'
        }
      </style>
      <section className="surface">
        <button
          type="button"
          aria-label={t("展开结论的依据", "Check the evidence")}
          aria-expanded={on}
          className="row"
          style={{ background: "transparent", padding: 0 }}
          onClick={() => setN(1 - n)}
        >
          <strong>{t("首屏耗时下降 25%", "25% faster start")}</strong>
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
