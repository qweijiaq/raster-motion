"use client";
import React, { useState } from "react";
const MODES = [
  { n: "正文", en: "Body", size: "5.2cqw", ls: "0em", meta: "16px · 0.00em" },
  {
    n: "标题",
    en: "Title",
    size: "8.2cqw",
    ls: "-0.03em",
    meta: "28px · -0.03em",
  },
  {
    n: "展板",
    en: "Poster",
    size: "11.4cqw",
    ls: "-0.06em",
    meta: "48px · -0.06em",
  },
];
export function TypeSpecimenPairDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 340,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  ratio?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(1);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const cur = MODES[idx];
  return (
    <div
      className="rm-tsp"
      data-craft="type-specimen-pair"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-tsp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5cqw;padding:6cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-tsp,.rm-tsp[data-dark='true']){background:#111112;color:#F4F4F5}.tsp-word{font-weight:720;line-height:1.05;border-bottom:2px solid #E0311F;padding-bottom:1cqw;transition:font-size var(--ms) cubic-bezier(.22,1,.36,1),letter-spacing var(--ms) cubic-bezier(.22,1,.36,1)}.tsp-meta{font:600 2cqw ui-monospace,monospace;opacity:.6}.tsp-btns{display:flex;gap:2cqw}.tsp-btns button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1.1cqw 3cqw;border-radius:99px;font-size:2.1cqw;font-weight:600;cursor:pointer}.tsp-btns button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}"
        }
      </style>
      <div
        className="tsp-word"
        style={{ fontSize: cur.size, letterSpacing: cur.ls }}
      >
        Aa 秩序
      </div>
      <div className="tsp-meta">{cur.meta}</div>
      <div className="tsp-btns">
        {MODES.map((m, i) => (
          <button
            key={m.en}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {lang === "zh" ? m.n : m.en}
          </button>
        ))}
      </div>
    </div>
  );
}
