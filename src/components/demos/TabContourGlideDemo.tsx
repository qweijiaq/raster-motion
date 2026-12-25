"use client";
import React, { useState } from "react";

export function TabContourGlideDemo({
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
  const [n, setN] = useState(1);

  const values = ["4∶3", "TSX", "WCAG"];
  const value = values[n];
  const options = [t("设计", "Design"), t("代码", "Code"), t("规范", "Specs")];
  return (
    <div
      data-craft="tab-contour-glide"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="center">
        <small>{options[n]}</small>
        <strong key={n} className="digits appear">
          {value}
        </strong>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("沿着标签滑动选中块", "Slide across the tabs")}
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
