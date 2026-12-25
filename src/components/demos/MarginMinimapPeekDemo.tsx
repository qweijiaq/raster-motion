"use client";
import React, { useState } from "react";

export function MarginMinimapPeekDemo({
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

  const values = ["01–04", "05–08", "09–12"];
  const value = values[n];
  const options = [t("开头", "Start"), t("中段", "Middle"), t("结尾", "End")];
  return (
    <div
      data-craft="margin-minimap-peek"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="row surface">
        <div style={{ position: "relative", paddingLeft: "4cqw" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              height: "8cqw",
              width: ".85cqw",
              background: "var(--ink)",
              transform: "translateY(" + n * 100 + "%)",
              transition: "transform var(--move)",
            }}
          />
          {options.map((v, i) => (
            <div
              key={i}
              style={{
                lineHeight: "8cqw",
                color: n === i ? "inherit" : "var(--sub)",
              }}
            >
              {v}
            </div>
          ))}
        </div>
        <strong key={n} className="digits appear">
          {value}
        </strong>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("用缩略图快速定位", "Jump through the outline")}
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
