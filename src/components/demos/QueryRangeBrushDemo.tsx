"use client";
import React, { useState } from "react";

export function QueryRangeBrushDemo({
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
  const [n, setN] = useState(2);

  const values = ["01–03", "04–06", "01–12"];
  const value = values[n];
  const options = [t("第一季", "Q1"), t("第二季", "Q2"), t("全年", "Year")];
  return (
    <div
      data-craft="query-range-brush"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          <strong key={n} className="digits appear">
            {value}
          </strong>
          <small>{t("月份", "Months")}</small>
        </div>
        <div className="bars" aria-hidden>
          {[32, 75, 52, 38, 74, 67, 49, 84, 60, 58, 98, 73].map((x, i) => (
            <i
              key={i}
              style={{
                opacity: n === 2 || Math.floor(i / 3) === n ? 1 : 0.14,
                transition: "opacity var(--move)",
                transform: "scaleY(" + x / 100 + ")",
                transitionDelay: ms ? i * 14 + "ms" : "0ms",
              }}
            />
          ))}
        </div>
        <div
          style={{
            width: n === 2 ? "100%" : "25%",
            transform: n === 1 ? "translateX(100%)" : "none",
            height: ".95cqw",
            background: "var(--ink)",
            transition: "transform var(--move),width var(--move)",
          }}
        />
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("缩小查询的日期范围", "Narrow the query range")}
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
