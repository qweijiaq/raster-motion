"use client";
import React, { useState } from "react";

const PRESETS = [
  { zh: "暖声", en: "Warm", g: [68, 48, 36] },
  { zh: "平直", en: "Flat", g: [50, 50, 50] },
  { zh: "明亮", en: "Bright", g: [34, 56, 78] },
];

export function EqCurveSculptDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 420,
  amp = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  amp?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [g, setG] = useState([68, 48, 36]);
  void amp;
  const y = (v: number) => 68 - v * 0.56;

  return (
    <div className="rm-eqc" data-dark={dark ? "true" : undefined} style={{ "--eqc-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-eqc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-eqc[data-dark="true"],[data-theme="dark"] .rm-eqc{background:#111112;color:#F4F4F5}
        .rm-eqc *{box-sizing:border-box}
        .eqc-card{width:70cqw;height:36cqw;background:#FFFFFF;border-radius:2.4cqw;border:1px solid rgba(0,0,0,.07);box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);padding:2.6cqw}
        .rm-eqc[data-dark="true"] .eqc-card,[data-theme="dark"] .rm-eqc .eqc-card{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .eqc-row{display:flex;gap:1.4cqw}
        .eqc-btn{appearance:none;border:1px solid rgba(128,128,128,.2);background:#FFFFFF;color:#18181B;font:inherit;font-size:2cqw;font-weight:620;padding:.85cqw 2.2cqw;border-radius:99px;cursor:pointer}
        .rm-eqc[data-dark="true"] .eqc-btn,[data-theme="dark"] .rm-eqc .eqc-btn{background:#27272A;color:#F4F4F5}
        .eqc-btn.is-on{background:#18181B;color:#FFFFFF;border-color:#18181B}
        .rm-eqc[data-dark="true"] .eqc-btn.is-on,[data-theme="dark"] .rm-eqc .eqc-btn.is-on{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-eqc *{transition:none!important}}
      `}</style>
      <div className="eqc-card">
        <svg viewBox="0 0 120 76" width="100%" height="100%" aria-hidden>
          <line x1="6" y1="40" x2="114" y2="40" stroke="rgba(128,128,128,0.2)" strokeDasharray="2 2" />
          <path
            d={`M6 40 C16 40, 18 ${y(g[0])}, 28 ${y(g[0])} S50 ${y(g[1])}, 60 ${y(g[1])} S82 ${y(g[2])}, 92 ${y(g[2])} S106 40, 114 40`}
            fill="none"
            stroke="#E0311F"
            strokeWidth="2.8"
            strokeLinecap="round"
            style={{ transition: `d var(--eqc-ms) cubic-bezier(.22,1,.36,1)` }}
          />
          {[[28, g[0], "LOW"], [60, g[1], "MID"], [92, g[2], "HIGH"]].map(([cx, val, lbl]) => (
            <g key={lbl as string}>
              <circle cx={cx as number} cy={y(val as number)} r="4" fill="#FFFFFF" stroke="#E0311F" strokeWidth="2.2" />
              <text x={cx as number} y="72" textAnchor="middle" fontSize="5" fontWeight="700" fill="#8E8E93">{lbl as string}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="eqc-row">
        {PRESETS.map((p) => (
          <button key={p.en} type="button" className={`eqc-btn ${g[0] === p.g[0] ? "is-on" : ""}`} onClick={() => setG(p.g)}>
            {cn ? p.zh : p.en}
          </button>
        ))}
      </div>
    </div>
  );
}
