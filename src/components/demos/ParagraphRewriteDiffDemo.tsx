"use client";
import React, { useState } from "react";

export function ParagraphRewriteDiffDemo({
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

  const values = [
    t("非常缓慢地", "very slowly"),
    t("缓慢地", "slowly"),
    t("轻轻地", "gently"),
  ];
  const value = values[n];
  const options = [
    t("原句", "Original"),
    t("精简", "Shorter"),
    t("定稿", "Final"),
  ];
  return (
    <div
      data-craft="paragraph-rewrite-diff"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="reader">
        {lang === "zh" ? (
          <>
            风
            <em key={n} className="accent appear">
              {value}
            </em>
            掀起窗帘。
          </>
        ) : (
          <>
            The curtain lifts{" "}
            <em key={n} className="accent appear">
              {value}
            </em>
            .
          </>
        )}
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("只替换句子中改写的部分", "Compare sentence edits")}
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
