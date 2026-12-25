"use client";
import React, { useState } from "react";

export function DensityToggleGridDemo({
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

  const rows = [
    t("网格", "Grid"),
    t("字距", "Tracking"),
    t("节奏", "Rhythm"),
    t("色彩", "Color"),
  ];
  const options = [
    t("紧凑", "Tight"),
    t("标准", "Regular"),
    t("宽松", "Roomy"),
  ];
  return (
    <div
      data-craft="density-toggle-grid"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        {rows.map((x, i) => (
          <div
            className="row"
            key={x}
            style={{
              paddingBlock: n * 1.18 + "cqw",
              transition: "padding var(--move)",
            }}
          >
            <b>{x}</b>
            <small>0{i + 1}</small>
          </div>
        ))}
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("调整列表间距", "Change row spacing")}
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
