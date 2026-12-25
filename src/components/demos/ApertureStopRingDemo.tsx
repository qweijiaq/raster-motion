"use client";
import React, { useId, useState } from "react";

const STOPS = [
  { f: "f/1.4", open: 22 },
  { f: "f/2.8", open: 16 },
  { f: "f/5.6", open: 11 },
  { f: "f/11", open: 6 },
];

export function ApertureStopRingDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 360,
  blur = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  blur?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(1);
  const clipId = useId();
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const cur = STOPS[idx];
  const openR = cur.open + (blur - 12) * 0.12;

  return (
    <div
      className="rm-asr"
      data-craft="aperture-stop-ring"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {`.rm-asr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#111112;color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}.asr-iris{width:30cqw;height:30cqw}.asr-blade{transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.asr-row{display:flex;gap:2cqw}.asr-row button{appearance:none;border:1px solid rgba(255,255,255,.18);background:transparent;color:#F4F4F5;padding:1.1cqw 2.8cqw;border-radius:99px;font:600 2.1cqw ui-monospace,monospace;cursor:pointer}.asr-row button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}`}
      </style>
      <svg viewBox="0 0 80 80" className="asr-iris" aria-label="Aperture blades">
        <defs>
          <clipPath id={clipId}>
            <circle cx="40" cy="40" r="32" />
          </clipPath>
        </defs>
        <circle cx="40" cy="40" r="32.5" fill="#F4F4F5" />
        <g clipPath={`url(#${clipId})`}>
          {[0, 60, 120, 180, 240, 300].map((base) => (
            <g key={base} transform={`rotate(${base} 40 40)`}>
              <rect
                className="asr-blade"
                x="40"
                y="0"
                width="44"
                height="80"
                fill="#1D1D20"
                stroke="#3A3A40"
                strokeWidth="0.9"
                style={{
                  transform: `translateX(${openR.toFixed(2)}px)`,
                }}
              />
            </g>
          ))}
        </g>
        <circle cx="40" cy="40" r="32.5" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="2" />
        <circle cx="40" cy="40" r="2.2" fill="#E0311F" />
      </svg>
      <div className="asr-row">
        {STOPS.map((s, i) => (
          <button
            key={s.f}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {s.f}
          </button>
        ))}
      </div>
    </div>
  );
}
