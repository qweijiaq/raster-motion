"use client";
import React, { useState } from "react";

export function PosterFormatRatioDemo({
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

  const values = ["1∶1", "4∶3", "16∶9"];
  const value = values[n];
  const options = [
    t("正方", "Square"),
    t("标准", "Classic"),
    t("宽屏", "Wide"),
  ];
  return (
    <div
      data-craft="poster-format-ratio"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="poster-format-ratio"] .format{box-shadow:var(--lift-shadow);display:flex;align-items:end;font-weight:600;letter-spacing:-.05em;color:var(--paper);border-radius:2.3cqw;padding:3cqw;transition:width var(--move),height var(--move),font-size var(--move),background var(--move)}[data-craft="poster-format-ratio"][data-state="2"] .format{color:white}'
        }
      </style>
      <div
        className="format"
        style={{
          width: [33, 44, 58.67][n] + "cqw",
          height: "33cqw",
          background: n === 2 ? "#c53221" : "var(--ink)",
          fontSize: [4, 6, 8][n] + "cqw",
        }}
      >
        {value}
      </div>
      <div
        className="choose"
        role="group"
        aria-label={t("改变海报比例", "Resize the poster")}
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
