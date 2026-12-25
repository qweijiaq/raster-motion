"use client";
import React, { useState } from "react";

export function NextPickCarouselDemo({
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
      data-craft="next-pick-carousel"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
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
            {t("01　基线与空间", "01　Baseline grid")}
          </div>
          <div
            className="reader"
            aria-hidden={!on}
            style={{ flex: "0 0 100%" }}
          >
            {t("02　可中断的动效", "02　Interruptions")}
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("上一篇", "Previous") : t("下一篇", "Next")}
      </button>
    </div>
  );
}
