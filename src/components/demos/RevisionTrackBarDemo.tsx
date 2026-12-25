"use client";
import React, { useState } from "react";

export function RevisionTrackBarDemo({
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

  const values = [
    t("建立网格", "Grid"),
    t("调整行距", "Spacing"),
    t("统一字重", "Weight"),
  ];
  const value = values[n];
  const options = ["v1.0", "v1.1", "v1.2"];
  return (
    <div
      data-craft="revision-track-bar"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="center">
        <strong key={n} className="appear">
          {value}
        </strong>
        <div className="track">
          <i style={{ transform: "scaleX(" + (n + 1) / 3 + ")" }} />
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("沿时间线查看修订", "Inspect the revision history")}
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
