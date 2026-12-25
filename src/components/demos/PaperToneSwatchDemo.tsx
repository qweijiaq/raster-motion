"use client";
import React, { useState } from "react";

export function PaperToneSwatchDemo({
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

  const values = ["#fff", "#eee5d6", "#19191b"];
  const value = values[n];
  const options = [t("棉白", "White"), t("暖米", "Warm"), t("炭黑", "Night")];
  return (
    <div
      data-craft="paper-tone-swatch"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section
        className="surface reader"
        style={{
          background: value,
          color: n === 2 ? "white" : "#202021",
          transition: "color var(--move), background var(--move)",
        }}
      >
        {t(
          "夜深了，窗外只剩下风吹过树叶的声音。",
          "Past midnight, only the leaves were moving.",
        )}
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("切换纸色，比较阅读对比度", "Try three paper tones")}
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
