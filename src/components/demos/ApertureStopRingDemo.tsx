"use client";
import React, { useState } from "react";

const STOPS = [
  { f: "1.4", r: 28, dof: "浅景深 · 人像" },
  { f: "2.8", r: 22, dof: "柔化虚化" },
  { f: "5.6", r: 16, dof: "均衡锐利" },
  { f: "11", r: 10, dof: "风光清晰" },
  { f: "16", r: 6.5, dof: "全景深 · 星芒" },
];

export function ApertureStopRingDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 380,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(1);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const cur = STOPS[idx];
  const rot = idx * 18;

  return (
    <div
      className="rm-asr"
      data-craft="aperture-stop-ring"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-asr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:radial-gradient(circle at 50% 42%,#232329 0%,#121215 68%,#09090b 100%);color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        .asr-top{width:64cqw;display:flex;justify-content:space-between;align-items:baseline;font:600 1.55cqw ui-monospace,monospace;letter-spacing:.08em;color:rgba(244,244,245,.52)}
        .asr-top strong{color:#E0311F;font-size:2.3cqw}
        .asr-lens{position:relative;width:30cqw;height:30cqw;border-radius:50%;background:#18181b;box-shadow:0 22px 44px -18px rgba(0,0,0,.9),inset 0 0 0 2px rgba(255,255,255,.16),inset 0 0 0 6px #0c0c0e;display:grid;place-items:center;overflow:hidden}
        .asr-svg{width:88%;height:88%;overflow:visible}
        .asr-blade-g{transform-origin:50px 50px;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .asr-hole{transition:r var(--ms) cubic-bezier(.22,1,.36,1)}
        .asr-scale{display:flex;gap:1.3cqw;flex-wrap:wrap;justify-content:center}
        .asr-scale button{appearance:none;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:rgba(244,244,245,.78);padding:.85cqw 2cqw;border-radius:99px;font:650 1.7cqw ui-monospace,monospace;cursor:pointer;transition:all 180ms ease}
        .asr-scale button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}
        .asr-dof{font-size:1.85cqw;color:rgba(244,244,245,.66)}
      `}</style>

      <div className="asr-top">
        <span>50MM · 6-BLADE IRIS</span>
        <strong>f/{cur.f}</strong>
      </div>

      <div className="asr-lens">
        <svg viewBox="0 0 100 100" className="asr-svg" aria-label={`Aperture f/${cur.f}`}>
          <circle cx="50" cy="50" r="46" fill="#0d0d10" stroke="rgba(255,255,255,.14)" strokeWidth="1.2" />
          <g className="asr-blade-g" style={{ transform: `rotate(${rot}deg)` }}>
            {Array.from({ length: 6 }, (_, i) => (
              <g key={i} transform={`rotate(${i * 60} 50 50)`}>
                <path
                  d={`M 50 ${50 - cur.r} L 96 ${50 - cur.r - 18} L 96 96 L 50 96 Z`}
                  fill={i % 2 === 0 ? "#242429" : "#1c1c21"}
                  stroke="rgba(255,255,255,.16)"
                  strokeWidth="0.7"
                />
              </g>
            ))}
          </g>
          <circle
            cx="50"
            cy="50"
            r={cur.r}
            fill="rgba(56,189,248,.16)"
            stroke="rgba(255,255,255,.28)"
            strokeWidth="0.9"
            className="asr-hole"
          />
          <circle cx="43" cy="43" r="3" fill="rgba(255,255,255,.24)" />
        </svg>
      </div>

      <div className="asr-scale" role="group" aria-label={lang === "zh" ? "光圈挡位" : "F-stop"}>
        {STOPS.map((s, i) => (
          <button
            key={s.f}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            f/{s.f}
          </button>
        ))}
      </div>

      <span className="asr-dof">{cur.dof}</span>
    </div>
  );
}
