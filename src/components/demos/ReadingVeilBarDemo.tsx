"use client";
import React, { useState } from "react";

export function ReadingVeilBarDemo({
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
  const [big, setBig] = useState(false);
  return (
    <div
      data-craft="reading-veil-bar"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <small>{t("短篇", "Story")}　03</small>
        <p
          className="reader"
          style={{
            fontSize: big ? "4.2cqw" : "3.5cqw",
            transition: "font-size var(--move)",
          }}
        >
          {t(
            "列车驶过海面，车窗里多了一道蓝色的线。",
            "The train passed the coast. A blue line appeared in the window.",
          )}
        </p>
        <div className="fold" data-show={on} inert={!on}>
          <div>
            <div className="row">
              <small>62%</small>
              <div style={{ width: "27cqw" }}>
                <div className="track">
                  <i style={{ transform: "scaleX(" + 0.62 + ")" }} />
                </div>
              </div>
              <button
                type="button"
                aria-label={t("放大字号", "Larger type")}
                aria-pressed={big}
                onClick={() => setBig(!big)}
              >
                {big ? "A−" : "A+"}
              </button>
            </div>
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("隐藏工具", "Hide tools") : t("显示工具", "Show tools")}
      </button>
    </div>
  );
}
