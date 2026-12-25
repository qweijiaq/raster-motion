"use client";
import React, { useState } from "react";

export function PairGlyphKernDemo({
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

  const values = ["−0.08 em", "0.00 em", "0.12 em"];
  const value = values[n];
  const options = [t("紧凑", "Tight"), t("标准", "Normal"), t("疏朗", "Loose")];
  return (
    <div
      data-craft="pair-glyph-kern"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="center">
        <div className="digits" style={{ fontSize: "20cqw", letterSpacing: 0 }}>
          A
          <span
            style={{
              fontSize: "inherit",
              display: "inline-block",
              transform: "translateX(" + [-0.08, 0, 0.12][n] + "em)",
              transition: "transform var(--move)",
            }}
          >
            V
          </span>
        </div>
        <small>{value}</small>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("让 A 和 V 靠近一点", "Adjust the space between A and V")}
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
