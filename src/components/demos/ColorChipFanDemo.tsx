"use client";
import React, { useState } from "react";
const CHIPS = ["#E0311F", "#1D4ED8", "#15803D", "#B45309", "#18181B"];
export function ColorChipFanDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 420,
  spread = 15,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  spread?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [open, setOpen] = useState(true);
  const [pick, setPick] = useState(0);
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  return (
    <div
      className="rm-ccf"
      data-craft="color-chip-fan"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-ccf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-ccf,.rm-ccf[data-dark='true']){background:#111112;color:#F4F4F5}.ccf-fan{position:relative;width:44cqw;height:28cqw;display:flex;justify-content:center;align-items:flex-end}.ccf-card{appearance:none;border:0;position:absolute;bottom:2cqw;width:10cqw;height:24cqw;border-radius:1.2cqw;transform-origin:50% 90%;cursor:pointer;box-shadow:0 8px 18px -10px rgba(0,0,0,.28);transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.ccf-row{display:flex;align-items:center;gap:3cqw}.ccf-row output{font:600 2.1cqw ui-monospace,monospace}.ccf-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 2.8cqw;border-radius:99px;font-size:2cqw;font-weight:620;cursor:pointer}"
        }
      </style>
      <div className="ccf-fan">
        {CHIPS.map((hex, i) => {
          const rot = open ? (i - 2) * spread : 0;
          const lift = open && i === pick ? -2.2 : 0;
          return (
            <button
              key={hex}
              type="button"
              className="ccf-card"
              style={{
                background: hex,
                transform: `rotate(${rot}deg) translateY(${lift}cqw)`,
                zIndex: i === pick ? 6 : i,
              }}
              onClick={() => {
                if (!open) setOpen(true);
                else setPick(i);
              }}
              aria-label={hex}
            />
          );
        })}
      </div>
      <div className="ccf-row">
        <output style={{ color: CHIPS[pick] }}>{CHIPS[pick]}</output>
        <button
          type="button"
          className="ccf-btn"
          onClick={() => setOpen((v) => !v)}
        >
          {lang === "zh"
            ? open
              ? "收拢色卡"
              : "展开色卡"
            : open
              ? "Fold"
              : "Fan out"}
        </button>
      </div>
    </div>
  );
}
