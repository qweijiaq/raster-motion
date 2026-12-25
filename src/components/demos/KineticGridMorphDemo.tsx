"use client";
import React, { useState } from "react";

export function KineticGridMorphDemo({
  lang = "zh",
  sceneId = "light",
  duration = 480,
  stagger = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(160, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);
  const modes =
    lang === "zh"
      ? ["网格", "轨道", "波浪", "十字"]
      : ["Grid", "Orbit", "Wave", "Cross"];
  const [mode, setMode] = useState(0);
  const bars = Array.from({ length: 16 }, (_, i) => i);
  const getTransform = (i: number) => {
    const r = Math.floor(i / 4);
    const c = i % 4;
    if (mode === 1) return `rotate(${(i * 22.5).toFixed(1)}deg) scaleX(1.25)`;
    if (mode === 2)
      return `translateY(${Math.sin((c + r * 0.5) * 1.1) * 1.8}cqw) rotate(${(c - 1.5) * 18}deg)`;
    if (mode === 3)
      return `rotate(${(r + c) % 2 === 0 ? 45 : -45}deg) scaleX(1.15)`;
    return "rotate(0deg)";
  };
  return (
    <div
      className="rm-kgm"
      data-craft="kinetic-grid-morph"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--kgm-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-kgm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-kgm[data-dark="true"],[data-theme="dark"] .rm-kgm{background:#111112;color:#F4F4F5}
        .rm-kgm *{box-sizing:border-box}
        .kgm-grid{display:grid;grid-template-columns:repeat(4,8cqw);gap:2.6cqw}
        .kgm-cell{height:3.6cqw;display:grid;place-items:center}
        .kgm-bar{width:6.8cqw;height:1.2cqw;border-radius:99px;background:currentColor;transition:transform var(--kgm-ms) var(--settle),background-color 220ms ease}
        .kgm-cell[data-a="true"] .kgm-bar{background:#E0311F}
        .kgm-tabs{display:flex;gap:.8cqw;padding:.6cqw;border-radius:99px;background:rgba(128,128,128,.12)}
        .kgm-tabs button{appearance:none;min-height:7.35cqw;border:0;background:transparent;color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease}
        .kgm-tabs button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-kgm[data-dark="true"] .kgm-tabs button[aria-pressed="true"],[data-theme="dark"] .rm-kgm .kgm-tabs button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-kgm *{transition:none!important}}
      `}</style>
      <div className="kgm-grid" aria-hidden>
        {bars.map((i) => (
          <div key={i} className="kgm-cell" data-a={i === 5 || i === 10}>
            <i
              className="kgm-bar"
              style={{
                transform: getTransform(i),
                transitionDelay: `${i * stg}ms`,
              }}
            />
          </div>
        ))}
      </div>
      <div className="kgm-tabs">
        {modes.map((m, i) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === i}
            onClick={() => setMode(i)}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
