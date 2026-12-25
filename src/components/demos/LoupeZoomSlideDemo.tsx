"use client";
import React, { useState } from "react";
const ZOOMS = [1, 1.5, 2];
export function LoupeZoomSlideDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  scale?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const z = ZOOMS[idx];
  return (
    <div
      className="rm-lzs"
      data-craft="loupe-zoom-slide"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-lzs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-lzs,.rm-lzs[data-dark='true']){background:#111112}.lzs-win{width:46cqw;height:26cqw;border-radius:1.8cqw;background:#fff;border:1px solid rgba(24,24,27,.14);overflow:hidden;display:grid;place-items:center}.lzs-inner{width:100%;height:100%;display:grid;place-items:center;background-image:linear-gradient(to right,rgba(24,24,27,.07) 1px,transparent 1px),linear-gradient(to bottom,rgba(24,24,27,.07) 1px,transparent 1px);background-size:6cqw 6cqw;transition:transform var(--ms) cubic-bezier(.22,1,.36,1);font-weight:750;font-size:6cqw;color:#18181B}.lzs-row{display:flex;gap:2cqw}.lzs-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1cqw 3cqw;border-radius:99px;font:600 2cqw ui-monospace,monospace;cursor:pointer}.lzs-row button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}"
        }
      </style>
      <div className="lzs-win">
        <div className="lzs-inner" style={{ transform: `scale(${z})` }}>
          <span>
            RM<em style={{ color: "#E0311F", fontStyle: "normal" }}>.</em>
          </span>
        </div>
      </div>
      <div className="lzs-row">
        {ZOOMS.map((v, i) => (
          <button
            key={v}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {Math.round(v * 100)}%
          </button>
        ))}
      </div>
    </div>
  );
}
