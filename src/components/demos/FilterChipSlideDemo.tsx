"use client";
import React, { useState } from "react";

export function FilterChipSlideDemo({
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

  const values = ["24", "14", "10"];
  const value = values[n];
  const options = [t("全部", "All"), t("组件", "UI"), t("模式", "Patterns")];
  return (
    <div
      data-craft="filter-chip-slide"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          <strong key={n} className="digits appear">
            {value}
          </strong>
          <small>{t("结果", "Results")}</small>
        </div>
        <div className="bars" aria-hidden>
          {[
            [72, 64, 52, 88, 26, 60, 68],
            [42, 44, 30, 36, 12, 40, 38],
            [30, 20, 22, 52, 14, 20, 30],
          ][n].map((x, i) => (
            <i
              key={i}
              style={{
                transform: "scaleY(" + x / 100 + ")",
                transitionDelay: ms ? i * 14 + "ms" : "0ms",
              }}
            />
          ))}
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("切换筛选条件，看数量变化", "Filter the results")}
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
