"use client";
import React, { useState } from "react";

const CHIPS = [
  { hex: "#E0311F", name: "Zurich", cr: "4.5:1" },
  { hex: "#1D4ED8", name: "Basel", cr: "6.7:1" },
  { hex: "#15803D", name: "Geneva", cr: "5.0:1" },
  { hex: "#B45309", name: "Bern", cr: "5.0:1" },
  { hex: "#18181B", name: "Ink", cr: "17.7:1" },
];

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
  const cur = CHIPS[pick];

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
        {`.rm-ccf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-ccf,.rm-ccf[data-dark='true']){background:#111112;color:#F4F4F5}.ccf-fan{position:relative;width:48cqw;height:30cqw;display:flex;justify-content:center;align-items:flex-end}.ccf-card{appearance:none;border:0;position:absolute;bottom:2cqw;width:10.5cqw;height:24cqw;border-radius:1.4cqw;transform-origin:50% 92%;cursor:pointer;box-shadow:0 10px 20px -10px rgba(0,0,0,.3);display:flex;align-items:flex-start;justify-content:center;padding-top:2cqw;color:#fff;font:600 1.4cqw ui-monospace,monospace;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.ccf-row{display:flex;align-items:center;gap:2.4cqw}.ccf-row output{font:650 2.1cqw ui-monospace,monospace}.ccf-cr{font:600 1.7cqw ui-monospace,monospace;padding:.5cqw 1.4cqw;border-radius:99px;background:rgba(24,24,27,.08)}.ccf-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 2.8cqw;border-radius:99px;font-size:2cqw;font-weight:620;cursor:pointer}`}
      </style>
      <div className="ccf-fan">
        {CHIPS.map((c, i) => {
          const rot = open ? (i - 2) * spread : 0;
          const lift = open && i === pick ? -3.4 : 0;
          return (
            <button
              key={c.hex}
              type="button"
              className="ccf-card"
              style={{
                background: c.hex,
                transform: `rotate(${rot}deg) translateY(${lift}cqw)`,
                zIndex: i === pick ? 6 : i + 1,
              }}
              onClick={() => {
                if (!open) setOpen(true);
                else setPick(i);
              }}
              aria-label={c.hex}
            >
              {open ? c.name.slice(0, 2).toUpperCase() : ""}
            </button>
          );
        })}
      </div>
      <div className="ccf-row">
        <output style={{ color: cur.hex }}>{cur.hex}</output>
        <span className="ccf-cr">WCAG {cur.cr}</span>
        <button type="button" className="ccf-btn" onClick={() => setOpen((v) => !v)}>
          {lang === "zh" ? (open ? "收拢色卡" : "展开色卡") : open ? "Fold" : "Fan out"}
        </button>
      </div>
    </div>
  );
}
