"use client";
import React, { useState } from "react";

export function WaitEtaMeterDemo({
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

  const values = ["48 s", "12 s", "0 s"];
  const value = values[n];
  const options = [
    t("前方 4 人", "4 ahead"),
    t("前方 1 人", "1 ahead"),
    t("已就绪", "Ready"),
  ];
  return (
    <div
      data-craft="wait-eta-meter"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          <span>{options[n]}</span>
          <strong key={n} className="digits appear">
            {value}
          </strong>
        </div>
        <div className="track">
          <i style={{ transform: "scaleX(" + [0.12, 0.74, 1][n] + ")" }} />
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("比较三种排队时长", "Compare queue estimates")}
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
