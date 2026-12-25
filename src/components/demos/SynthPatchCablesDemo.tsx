"use client";
import { dragAxis } from "./wave-input";
import React, { useState } from "react";

export function SynthPatchCablesDemo({
  lang = "zh",
  sceneId = "modular",
  duration = 420,
  pull = 28,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  pull?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));
  const [route, setRoute] = useState(1);
  const targets = [
    { x: 24, label: "FILTER" },
    { x: 50, label: "DELAY" },
    { x: 76, label: "OUT" },
  ];
  const tx = targets[route].x;

  return (
    <div
      className="rm-spc"
      data-craft="synth-patch-cables"
      data-wave=""
      data-still={reducedMotion}
      data-dark={dark ? "true" : undefined}
      style={{ "--spc-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-spc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-spc[data-dark="true"],[data-theme="dark"] .rm-spc{background:#111112;color:#F4F4F5}
        .rm-spc *{box-sizing:border-box}
        .spc-bay{width:68cqw;height:40cqw;background:#FFFFFF;border-radius:2.4cqw;border:0;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);padding:2cqw;display:flex;flex-direction:column;justify-content:space-between}
        .rm-spc[data-dark="true"] .spc-bay,[data-theme="dark"] .rm-spc .spc-bay{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .spc-row{display:flex;justify-content:space-around;gap:1.2cqw}
        .spc-btn{min-height:8cqw;appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;font-size:2.7cqw;font-weight:640;padding:.8cqw 2.1cqw;border-radius:2.35cqw;cursor:pointer}
        .rm-spc[data-dark="true"] .spc-btn,[data-theme="dark"] .rm-spc .spc-btn{background:#27272A;color:#F4F4F5}
        .spc-btn.is-on{background:#E0311F;color:#FFFFFF;border-color:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-spc *{transition:none!important}}
      .spc-bay{padding:0;width:65cqw;height:39cqw;background:none;box-shadow:none}.spc-bay svg{overflow:visible;pointer-events:none}.rm-spc .spc-btn{border:0}.rm-spc .spc-btn.is-on{background:var(--ink);color:var(--paper)}
.rm-spc .spc-bay{background:none}
`}</style>
      <div
        className="spc-bay"
        {...dragAxis(cn ? "输出接口" : "Destination", route, 0, 2, setRoute)}
        aria-valuetext={targets[route].label}
      >
        <svg viewBox="0 0 100 58" width="100%" height="100%" aria-hidden>
          <text
            x="24"
            y="10"
            textAnchor="middle"
            fontSize="5"
            fontWeight="700"
            fill="var(--sub)"
          >
            OSC
          </text>
          <circle cx="24" cy="18" r="5" fill="#18181B" />
          <circle cx="24" cy="18" r="2.2" fill="#E0311F" />
          {targets.map((t, i) => (
            <g key={t.label}>
              <circle
                cx={t.x}
                cy="46"
                r="5"
                fill={route === i ? "#E0311F" : "#71717A"}
              />
              <circle cx={t.x} cy="46" r="2" fill="#FFFFFF" />
              <text
                x={t.x}
                y="56"
                textAnchor="middle"
                fontSize="4.6"
                fontWeight="700"
                fill="var(--sub)"
              >
                {t.label}
              </text>
            </g>
          ))}
          <path
            d={`M24 18 C24 ${18 + pull * 0.7} ${tx} ${46 + pull * 0.25} ${tx} 46`}
            fill="none"
            stroke="#E0311F"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{ transition: `d var(--spc-ms) var(--settle)` }}
          />
        </svg>
      </div>
      <div className="spc-row">
        {targets.map((t, i) => (
          <button
            key={t.label}
            type="button"
            className={`spc-btn ${route === i ? "is-on" : ""}`}
            aria-pressed={route === i}
            onClick={() => setRoute(i)}
          >
            {cn ? `接至 ${t.label}` : t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
