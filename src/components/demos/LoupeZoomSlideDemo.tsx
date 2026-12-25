"use client";
import React, { useState } from "react";

const ZOOMS = [1, 1.5, 2];

export function LoupeZoomSlideDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 360,
  scale = 200,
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
  const [idx, setIdx] = useState(1);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const z = idx === 2 ? scale / 100 : ZOOMS[idx];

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
        {`.rm-lzs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-lzs,.rm-lzs[data-dark='true']){background:#111112}.lzs-win{width:50cqw;height:28cqw;border-radius:1.8cqw;background:#fff;border:1px solid rgba(24,24,27,.14);overflow:hidden;display:grid;place-items:center;cursor:crosshair}.lzs-inner{width:100%;height:100%;display:grid;place-items:center;background-image:linear-gradient(to right,rgba(24,24,27,.08) 1px,transparent 1px),linear-gradient(to bottom,rgba(24,24,27,.08) 1px,transparent 1px);background-size:6cqw 6cqw;transition:transform var(--ms) cubic-bezier(.22,1,.36,1),transform-origin 120ms linear;font-weight:760;font-size:6.4cqw;color:#18181B}.lzs-row{display:flex;gap:2cqw}.lzs-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1cqw 3cqw;border-radius:99px;font:600 2cqw ui-monospace,monospace;cursor:pointer}.lzs-row button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}`}
      </style>
      <div
        className="lzs-win"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setOrigin({
            x: Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)),
            y: Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100)),
          });
        }}
        onPointerLeave={() => setOrigin({ x: 50, y: 50 })}
      >
        <div
          className="lzs-inner"
          style={{
            transformOrigin: `${origin.x.toFixed(1)}% ${origin.y.toFixed(1)}%`,
            transform: `scale(${z})`,
          }}
        >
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
            {Math.round((i === 2 ? scale / 100 : v) * 100)}%
          </button>
        ))}
      </div>
    </div>
  );
}
