"use client";
import React, { useState } from "react";

export function WordWrapBreatheDemo({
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

  const values = ["32", "49", "69"];
  const value = values[n];
  const options = [t("窄栏", "Narrow"), t("标准", "Normal"), t("宽幅", "Wide")];
  return (
    <div
      data-craft="word-wrap-breathe"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section
        className="reader"
        style={{ width: value + "cqw", transition: "width var(--move)" }}
      >
        {t(
          "一行能读多少字，取决于字号、间距和页面的宽度。",
          "The size and spacing of type affect how many words fit on a line.",
        )}
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("改变栏宽，观察换行", "Adjust the text column")}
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
