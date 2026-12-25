"use client";
import React, { useState } from "react";

export function ReportRefreshPulseDemo({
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

  const values = ["824", "1,243", "1,859"];
  const value = values[n];
  const options = [t("早晨", "AM"), t("午间", "Noon"), t("晚间", "PM")];
  return (
    <div
      data-craft="report-refresh-pulse"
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
            [15, 20, 40, 25, 60, 40, 65],
            [24, 44, 38, 64, 77, 61, 82],
            [46, 38, 69, 73, 56, 70, 97],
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
        aria-label={t("比较一天内的三次快照", "Inspect three snapshots")}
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
