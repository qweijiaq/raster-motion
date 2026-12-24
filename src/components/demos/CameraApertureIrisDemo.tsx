"use client";
import React, { useState } from "react";

const STOPS = ["f/1.4", "f/2.8", "f/5.6", "f/11", "f/16"];

export function CameraApertureIrisDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 420,
  aperture = 52,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  aperture?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(1);
  const openR = [40, 32, 24, 16, 10][idx] * (aperture / 52);

  return (
    <div className="rm-cai" data-dark={dark ? "true" : undefined} style={{ "--cai-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-cai{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-cai[data-dark="true"],[data-theme="dark"] .rm-cai{background:#111112;color:#F4F4F5}
        .rm-cai *{box-sizing:border-box}
        .cai-lens{width:42cqw;height:42cqw;border-radius:50%;background:#18181B;padding:2.6cqw;box-shadow:0 2.2cqw 4.2cqw rgba(0,0,0,.22),inset 0 0 0 1px rgba(255,255,255,.12);display:grid;place-items:center}
        .cai-ring{display:flex;gap:1.2cqw}
        .cai-btn{appearance:none;border:1px solid rgba(128,128,128,.2);background:#FFFFFF;color:#18181B;font:inherit;font-size:2cqw;font-weight:640;padding:.85cqw 1.8cqw;border-radius:99px;cursor:pointer;transition:all 160ms ease}
        .rm-cai[data-dark="true"] .cai-btn,[data-theme="dark"] .rm-cai .cai-btn{background:#27272A;color:#F4F4F5}
        .cai-btn.is-on{background:#E0311F;color:#FFFFFF;border-color:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-cai *{transition:none!important}}
      `}</style>
      <div className="cai-lens">
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-label={cn ? "光圈叶片" : "Aperture blades"}>
          <circle cx="50" cy="50" r="46" fill="#09090B" />
          <g style={{ transformOrigin: "50px 50px", transform: `rotate(${idx * 14}deg)`, transition: `transform var(--cai-ms) cubic-bezier(.22,1,.36,1)` }}>
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <path
                key={a}
                d={`M50 ${50 - Math.min(42, openR)} L96 14 L96 50 Z`}
                fill="#27272A"
                stroke="#3F3F46"
                strokeWidth="0.9"
                transform={`rotate(${a} 50 50)`}
                style={{ transition: `d var(--cai-ms) cubic-bezier(.22,1,.36,1)` }}
              />
            ))}
          </g>
          <circle cx="50" cy="50" r={Math.min(40, openR)} fill="rgba(224,49,31,0.16)" stroke="#E0311F" strokeWidth="1" style={{ transition: `r var(--cai-ms) cubic-bezier(.22,1,.36,1)` }} />
        </svg>
      </div>
      <div className="cai-ring">
        {STOPS.map((s, i) => (
          <button key={s} type="button" className={`cai-btn ${idx === i ? "is-on" : ""}`} onClick={() => setIdx(i)}>{s}</button>
        ))}
      </div>
    </div>
  );
}
