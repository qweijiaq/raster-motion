"use client";
import React, { useState } from "react";

export function ThreadContinueBarDemo({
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
  const rows = [
    t("周一　定下网格", "Mon　Grid"),
    t("周三　调整间距", "Wed　Spacing"),
    t("今天　复查窄屏", "Today　Mobile review"),
  ];
  return (
    <div
      data-craft="thread-continue-bar"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="thread-continue-bar"] .line{padding-block:1.65cqw;color:var(--sub);transition:opacity var(--move),transform var(--move)}'
        }
      </style>
      <section className="surface">
        <button
          type="button"
          aria-label={t("展开上次讨论的三轮对话", "Resume the previous thread")}
          aria-expanded={on}
          className="row"
          style={{ background: "transparent", padding: 0 }}
          onClick={() => setN(1 - n)}
        >
          <strong>{t("继续上次对话", "Resume thread")}</strong>
          <span className="accent" style={{ fontSize: "4.8cqw" }}>
            {on ? "−" : "+"}
          </span>
        </button>
        <div className="fold" data-show={on} inert={!on}>
          <div>
            {rows.map((v, i) => (
              <div
                className="line"
                key={i}
                style={{
                  opacity: n,
                  transform: on ? "none" : "translateY(-1.6cqw)",
                  transitionDelay: on ? ms * i * 0.15 + "ms" : "0ms",
                }}
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
