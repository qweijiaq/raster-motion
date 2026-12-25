"use client";
import React, { useState } from "react";

export function WeekRecapCardDemo({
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
  const on = n === 1;
  const days = [2, 4, 6, 2, 5, 7, 4];
  return (
    <div
      data-craft="week-recap-card"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="week-recap-card"] .fold small{flex:1;text-align:center}[data-craft="week-recap-card"] .fold .row{gap:1.8cqw}'
        }
      </style>
      <section className="surface">
        <div className="row">
          <b className="digits">{days.reduce((s, x) => s + x, 0)}</b>
          <span>{t("本周笔记", "Notes this week")}</span>
        </div>
        <div className="bars" aria-hidden>
          {days
            .map((d) => (on ? d * 13 : 14))
            .map((x, i) => (
              <i
                key={i}
                style={{
                  transform: "scaleY(" + x / 100 + ")",
                  transitionDelay: ms ? i * 14 + "ms" : "0ms",
                }}
              />
            ))}
        </div>
        <div className="fold" data-show={on} inert={!on}>
          <div>
            <div className="row">
              {days.map((x, i) => (
                <small key={i}>{x}</small>
              ))}
            </div>
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("只看总数", "Total") : t("展开每天", "By day")}
      </button>
    </div>
  );
}
