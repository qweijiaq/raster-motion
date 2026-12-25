"use client";
import React, { useState } from "react";

export function FlashcardRecallFlipDemo({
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
      data-craft="flashcard-recall-flip"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="flashcard-recall-flip"] .flip{height:34cqw;position:relative;transform-style:preserve-3d;transition:transform var(--move)}[data-craft="flashcard-recall-flip"] .face{position:absolute;inset:0;backface-visibility:hidden;display:grid;place-items:center;text-align:center;font-size:4.65cqw;font-weight:560}[data-craft="flashcard-recall-flip"] .reverse{transform:rotateY(180deg);background:var(--ink);color:var(--paper);font-size:3.95cqw}'
        }
      </style>
      <section style={{ perspective: "130cqw" }}>
        <div
          className="flip"
          style={{ transform: on ? "rotateY(180deg)" : "none" }}
        >
          <div className="face surface" aria-hidden={on}>
            {"Kerning"}
          </div>
          <div className="face reverse surface" aria-hidden={!on}>
            {t("调节一对字母的间距。", "Spacing between a pair of letters.")}
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("回到术语", "Term") : t("查看释义", "Definition")}
      </button>
    </div>
  );
}
