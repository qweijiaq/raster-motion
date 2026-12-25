"use client";
import React, { useState } from "react";
const MODES = [
  { l: "-0.08em", x: -4.2 },
  { l: "0.00em", x: 0 },
  { l: "+0.08em", x: 4.2 },
];
export function TypeKerningPairDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  shift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  return (
    <div
      className="rm-tkp"
      data-craft="type-kerning-pair"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-tkp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-tkp,.rm-tkp[data-dark='true']){background:#111112;color:#F4F4F5}.tkp-pair{display:flex;align-items:baseline;font-size:16cqw;font-weight:750;line-height:1;letter-spacing:0}.tkp-v{color:#E0311F;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.tkp-row{display:flex;gap:2cqw}.tkp-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1cqw 2.6cqw;border-radius:99px;font:600 2cqw ui-monospace,monospace;cursor:pointer}.tkp-row button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}"
        }
      </style>
      <div className="tkp-pair">
        <span>A</span>
        <span
          className="tkp-v"
          style={{ transform: `translateX(${MODES[idx].x}cqw)` }}
        >
          V
        </span>
      </div>
      <div className="tkp-row">
        {MODES.map((m, i) => (
          <button
            key={m.l}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {m.l}
          </button>
        ))}
      </div>
    </div>
  );
}
