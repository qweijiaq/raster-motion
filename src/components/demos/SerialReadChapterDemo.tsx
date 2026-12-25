"use client";
import React, { useState } from "react";

export function SerialReadChapterDemo({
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

  const values = ["100%", "67%", "8%"];
  const value = values[n];
  const options = [
    t("第一章", "One"),
    t("第二章", "Two"),
    t("第三章", "Three"),
  ];
  return (
    <div
      data-craft="serial-read-chapter"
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
          <i style={{ transform: "scaleX(" + parseFloat(value) / 100 + ")" }} />
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("切换章节，保留各自的进度", "Switch between chapters")}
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
