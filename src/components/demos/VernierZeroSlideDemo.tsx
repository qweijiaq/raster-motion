"use client";
import React, { useState } from "react";
const VALS = [0, 12, 24, 36, 48];
export function VernierZeroSlideDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  step?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(2);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  return (
    <div
      className="rm-vzs"
      data-craft="vernier-zero-slide"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-vzs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-vzs,.rm-vzs[data-dark='true']){background:#111112;color:#F4F4F5}.vzs-ruler{position:relative;width:62cqw;height:14cqw;background:#fff;border:1px solid rgba(24,24,27,.16);border-radius:1.2cqw;display:flex;align-items:flex-end;justify-content:space-between;padding:0 5cqw 0}.vzs-tick{width:1px;background:#18181B}.vzs-pin{position:absolute;top:-1.5cqw;bottom:-1.5cqw;width:2px;background:#E0311F;transition:left var(--ms) cubic-bezier(.22,1,.36,1)}.vzs-val{font:700 4cqw ui-monospace,monospace;color:#E0311F}.vzs-row{display:flex;gap:1.8cqw}.vzs-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1cqw 2.4cqw;border-radius:99px;font:600 2cqw ui-monospace,monospace;cursor:pointer}.vzs-row button[aria-pressed='true']{background:#18181B;border-color:#18181B;color:#fff}"
        }
      </style>
      <div className="vzs-ruler">
        {Array.from({ length: 17 }, (_, i) => (
          <i
            key={i}
            className="vzs-tick"
            style={{
              height: i % 4 === 0 ? "8cqw" : i % 2 === 0 ? "5.2cqw" : "3cqw",
              opacity: i % 4 === 0 ? 1 : 0.45,
            }}
          />
        ))}
        <span className="vzs-pin" style={{ left: `calc(8% + ${idx * 21}%)` }} />
      </div>
      <div className="vzs-val">{VALS[idx]} mm</div>
      <div className="vzs-row">
        {VALS.map((v, i) => (
          <button
            key={v}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
