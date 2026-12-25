"use client";
import React, { useState } from "react";

export function DiffResolveMergeDemo({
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
    t("网格", "Grid"),
    t("节奏", "Rhythm"),
    t("网格与节奏", "Grid and rhythm"),
  ];
  const value = values[n];
  const options = [t("原稿", "Local"), t("新稿", "New"), t("合并", "Both")];
  return (
    <div
      data-craft="diff-resolve-merge"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface center">
        <small>{t("合并预览", "Merge preview")}</small>
        <strong className="appear" key={n} style={{ fontSize: "6cqw" }}>
          {value}
        </strong>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("选择保留哪一版修改", "Resolve the conflicting edit")}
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
