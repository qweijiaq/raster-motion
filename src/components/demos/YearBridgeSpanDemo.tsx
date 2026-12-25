"use client";
import React, { useState } from "react";

export function YearBridgeSpanDemo({
  lang = "zh",
  sceneId = "light",
  duration = 470,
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

  return (
    <div
      data-craft="year-bridge-span"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="year-bridge-span"] .dates{display:flex;transition:transform var(--move)}[data-craft="year-bridge-span"] .dates b{flex:0 0 20%;line-height:10cqw;border-radius:2.5cqw;transition:color var(--move),background var(--move)}[data-craft="year-bridge-span"] .dates [aria-current]{background:var(--ink);color:var(--paper)}'
        }
      </style>
      <section className="surface center">
        <b className="digits appear" key={n}>
          {2026 + n}
        </b>
        <small>{on ? t("一月", "January") : t("十二月", "December")}</small>
        <div style={{ overflow: "hidden" }}>
          <div
            className="dates"
            style={{ transform: "translateX(" + -n * 20 + "%)" }}
          >
            {[29, 30, 31, 1, 2, 3].map((x, i) => (
              <b key={x} aria-current={i === 2 + n ? "date" : undefined}>
                {x}
              </b>
            ))}
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("返回上年", "Previous year") : t("跨到明年", "Next year")}
      </button>
    </div>
  );
}
