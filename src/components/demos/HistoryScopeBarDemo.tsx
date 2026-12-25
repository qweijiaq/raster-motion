"use client";
import React, { useState } from "react";

export function HistoryScopeBarDemo({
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

  const values = ["12", "64", "218"];
  const value = values[n];
  const options = [
    t("今日", "Today"),
    t("近 7 天", "7 days"),
    t("近 30 天", "30 days"),
  ];
  return (
    <div
      data-craft="history-scope-bar"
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
          <small>{t("浏览", "Views")}</small>
        </div>
        <div className="bars" aria-hidden>
          {[
            [23, 41, 65, 38, 74, 20, 32],
            [52, 38, 76, 58, 44, 90, 72],
            [23, 32, 58, 47, 69, 72, 94],
          ][n].map((x, i) => (
            <i
              key={i}
              style={{
                transform: "scaleY(" + x / 100 + ")",
                transitionDelay: ms ? i * 14 + "ms" : "0ms",
              }}
            />
          ))}
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("从一天切换到整月", "Change the history window")}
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
