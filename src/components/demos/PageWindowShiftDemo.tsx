"use client";
import React, { useState } from "react";

export function PageWindowShiftDemo({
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

  const options = ["1–5", "6–10", "11–15"];
  return (
    <div
      data-craft="page-window-shift"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <div style={{ overflow: "hidden", width: "65cqw" }}>
        <div
          className="row"
          style={{
            gap: 0,
            transform: "translateX(" + -100 * n + "%)",
            transition: "transform var(--move)",
          }}
        >
          {Array.from({ length: 15 }, (_, i) => (
            <b
              className="center"
              key={i}
              style={{ flex: "0 0 20%", fontSize: "5cqw" }}
            >
              {i + 1}
            </b>
          ))}
        </div>
      </div>
      <div
        className="choose"
        role="group"
        aria-label={t("让页码窗口向前滑动", "Move the page window")}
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
