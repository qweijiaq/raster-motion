"use client";
import React, { useState } from "react";

export function QuietPageVeilDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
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
      data-craft="quiet-page-veil"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="quiet-page-veil"] small{transition:opacity var(--move)}[data-craft="quiet-page-veil"][data-state="1"] small{opacity:0}'
        }
      </style>
      <section className="surface">
        <small>{t("短篇", "Story")}　03</small>
        <p className="reader">
          {t(
            "列车驶过海面，车窗里多了一道蓝色的线。",
            "The train passed the coast. A blue line appeared in the window.",
          )}
        </p>
        <small>{t("注释", "Notes")}　02</small>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("恢复页面", "Show details") : t("纯净阅读", "Read quietly")}
      </button>
    </div>
  );
}
