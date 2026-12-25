"use client";
import React, { useState } from "react";

export function QuizAnswerRevealDemo({
  lang = "zh",
  sceneId = "light",
  duration = 465,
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
      data-craft="quiz-answer-reveal"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="quiz-answer-reveal"] .flip{height:34cqw;position:relative;transform-style:preserve-3d;transition:transform var(--move)}[data-craft="quiz-answer-reveal"] .face{position:absolute;inset:0;backface-visibility:hidden;display:grid;place-items:center;text-align:center;font-size:4.65cqw;font-weight:560}[data-craft="quiz-answer-reveal"] .reverse{transform:rotateY(180deg);background:var(--ink);color:var(--paper);font-size:3.95cqw}'
        }
      </style>
      <section style={{ perspective: "130cqw" }}>
        <div
          className="flip"
          style={{ transform: on ? "rotateY(180deg)" : "none" }}
        >
          <div className="face surface" aria-hidden={on}>
            {t("一秒有多少毫秒？", "How many ms in a second?")}
          </div>
          <div className="face reverse surface" aria-hidden={!on}>
            {"1,000 ms"}
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("再试一次", "Retry") : t("查看答案", "Answer")}
      </button>
    </div>
  );
}
