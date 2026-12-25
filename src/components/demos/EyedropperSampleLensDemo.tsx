"use client";
import React, { useState } from "react";

export function EyedropperSampleLensDemo({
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

  const values = ["#18181B", "#E0311F", "#FFFFFF"];
  const value = values[n];
  const options = [t("碳黑", "Ink"), t("朱红", "Red"), t("瓷白", "White")];
  return (
    <div
      data-craft="eyedropper-sample-lens"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="eyedropper-sample-lens"] .palette{position:relative;display:flex;border-radius:2.7cqw;box-shadow:var(--lift-shadow)}[data-craft="eyedropper-sample-lens"] .palette i{width:20cqw;height:14cqw}[data-craft="eyedropper-sample-lens"] .palette b{position:absolute;top:-3cqw;left:6cqw;width:8cqw;height:8cqw;border-radius:50%;box-shadow:0 0 0 .9cqw var(--paper),0 .65cqw 2cqw #0003;transition:transform var(--move),background var(--move)}'
        }
      </style>
      <div className="palette">
        {values.map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
        <b
          style={{
            background: value,
            transform: "translateX(" + n * 20 + "cqw)",
          }}
        />
      </div>
      <strong className="appear" key={n}>
        {value}
      </strong>
      <div
        className="choose"
        role="group"
        aria-label={t("从色样读取色值", "Sample a color")}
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
