"use client";
import React, { useState } from "react";
export function FilmFrameCounterDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 280,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  max?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [frame, setFrame] = useState(12);
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));
  return (
    <div
      className="rm-ffc"
      data-craft="film-frame-counter"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-ffc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#111112;color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}.ffc-win{width:22cqw;height:22cqw;border-radius:50%;background:#18181B;border:2px solid rgba(255,255,255,.2);display:grid;place-items:center;position:relative;box-shadow:inset 0 8px 18px rgba(0,0,0,.55)}.ffc-win b{font:700 7.2cqw ui-monospace,monospace;color:#E0311F;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.ffc-btn{appearance:none;border:0;background:#E0311F;color:#fff;padding:1.2cqw 3.4cqw;border-radius:99px;font-size:2.1cqw;font-weight:620;cursor:pointer}"
        }
      </style>
      <div className="ffc-win">
        <b key={frame}>{String(frame).padStart(2, "0")}</b>
      </div>
      <button
        type="button"
        className="ffc-btn"
        onClick={() => setFrame((f) => (f >= 36 ? 1 : f + 1))}
      >
        {lang === "zh" ? "过片 +1" : "Advance"}
      </button>
    </div>
  );
}
