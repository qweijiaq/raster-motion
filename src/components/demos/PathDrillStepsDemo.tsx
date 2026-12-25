"use client";
import React, { useState } from "react";

export function PathDrillStepsDemo({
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

  const values = ["Raster", "Components", "Motion"];
  const options = [t("项目", "Projects"), t("组件", "UI"), t("动效", "Motion")];
  return (
    <div
      data-craft="path-drill-steps"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        {values.map((x, i) => (
          <div
            key={i}
            style={{
              paddingLeft: 6 * i + "cqw",
              fontWeight: n === i ? 640 : 400,
              color: n >= i ? "var(--ink)" : "var(--sub)",
              transform: n >= i ? "none" : "translateX(2cqw)",
              transition: "transform var(--move),color var(--move)",
            }}
          >
            {i ? "↳ " : ""}
            {x}
          </div>
        ))}
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("逐层打开目录，再退回", "Move along the path")}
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
