"use client";
import React, { useState } from "react";
const SLIDES = [
  { n: "01", c: "#18181B", t: "光与影" },
  { n: "02", c: "#E0311F", t: "色与温" },
  { n: "03", c: "#1D4ED8", t: "形与序" },
];
export function SlideProjectorTrayDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 380,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  return (
    <div
      className="rm-spt"
      data-craft="slide-projector-tray"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-spt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-spt,.rm-spt[data-dark='true']){background:#111112}.spt-win{width:48cqw;height:28cqw;border-radius:1.8cqw;overflow:hidden;box-shadow:0 14px 28px -16px rgba(0,0,0,.3)}.spt-rail{display:flex;height:100%;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.spt-slide{min-width:100%;display:grid;place-items:center;color:#fff;font-weight:700}.spt-slide small{font:600 2cqw ui-monospace,monospace;opacity:.7}.spt-slide strong{font-size:4.6cqw}.spt-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.1cqw 3.2cqw;border-radius:99px;font-size:2.1cqw;font-weight:620;cursor:pointer}"
        }
      </style>
      <div className="spt-win">
        <div
          className="spt-rail"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {SLIDES.map((s) => (
            <div key={s.n} className="spt-slide" style={{ background: s.c }}>
              <small>SLIDE {s.n}</small>
              <strong>{s.t}</strong>
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="spt-btn"
        onClick={() => setIdx((i) => (i + 1) % 3)}
      >
        {lang === "zh" ? "推进下一张 →" : "Next slide →"}
      </button>
    </div>
  );
}
