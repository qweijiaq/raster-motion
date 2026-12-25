"use client";
import React, { useState } from "react";

export function PopupOriginSpringDemo({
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
    t("左对齐", "Start"),
    t("居中", "Center"),
    t("右对齐", "End"),
  ];
  const value = values[n];
  const options = [t("左", "Left"), t("中", "Center"), t("右", "Right")];
  return (
    <div
      data-craft="popup-origin-spring"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section>
        <div
          className="message center"
          style={{
            width: "22cqw",
            transform: "translateX(" + n * 22 + "cqw)",
            transition: "transform var(--move)",
          }}
        >
          <div key={n} className="appear">
            {value}
          </div>
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t(
          "从三个不同的锚点打开提示",
          "Open a tip from each anchor",
        )}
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
