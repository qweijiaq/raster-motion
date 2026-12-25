"use client";
import React, { useState } from "react";

const WEIGHTS = [0, 100, 250, 500];

export function SpringScaleWeighDemo({
  lang = "zh",
  sceneId = "brass",
  duration = 560,
  stretch = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stretch?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const blockColor = sceneId === "steel" ? "#3F3F46" : "#876019";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [mass, setMass] = useState(250);
  const drop = (mass / 500) * stretch;

  return (
    <div
      className="rm-ssw"
      data-craft="spring-scale-weigh"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--ssw-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-ssw{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-ssw{background:#111112;color:#F4F4F5}
        .rm-ssw *{box-sizing:border-box}
        .ssw-rig{position:relative;width:30cqw;height:44cqw;display:flex;flex-direction:column;align-items:center}
        .ssw-top{width:18cqw;height:2.4cqw;border-radius:99px;background:#18181B}
        [data-theme="dark"] .ssw-top{background:#F4F4F5}
        .ssw-coil{width:6cqw;height:14cqw;transition:height var(--ssw-ms) cubic-bezier(.34,1.5,.64,1);display:flex;flex-direction:column;justify-content:space-between;align-items:center}
        .ssw-ring{width:100%;height:.8cqw;border-radius:99px;background:#71717A}
        .ssw-pan{margin-top:.6cqw;width:16cqw;height:11cqw;border-radius:1.6cqw;background:${blockColor};color:#FFFFFF;display:grid;place-items:center;font-size:3.08cqw;font-weight:630;box-shadow:0 1.2cqw 2.4cqw rgba(0,0,0,.18);transition:opacity 200ms ease,transform var(--ssw-ms) cubic-bezier(.34,1.5,.64,1)}
        .ssw-row{display:flex;gap:1.4cqw}
        .ssw-btn{min-height:8cqw;appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;font-size:2.7cqw;font-weight:620;padding:.85cqw 2cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .ssw-btn{background:#27272A;color:#F4F4F5}
        .ssw-btn.is-on{background:#E0311F;color:#FFFFFF;border-color:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-ssw *{transition:none!important}}
      .ssw-coil{display:block;flex-shrink:0;overflow:visible}.ssw-pan{flex-shrink:0}.ssw-row{gap:1cqw}.ssw-rig{height:43cqw}
`}</style>
      <div className="ssw-rig" role="status">
        <div className="ssw-top" />
        <svg
          viewBox="0 0 24 70"
          preserveAspectRatio="none"
          className="ssw-coil"
          style={{ height: 11 + drop + "cqw" }}
          aria-hidden
        >
          <path
            d="M12 0V4 Q-8 9 12 14 T12 24 T12 34 T12 44 T12 54 T12 64 V70"
            stroke="currentColor"
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
        <div
          className="ssw-pan"
          style={{
            opacity: mass === 0 ? 0.35 : 1,
            transform: `scale(${0.86 + (mass / 500) * 0.2})`,
          }}
        >
          {mass === 0 ? (cn ? "空钩" : "0g") : `${mass}g`}
        </div>
      </div>
      <div className="ssw-row">
        {WEIGHTS.map((w) => (
          <button
            key={w}
            type="button"
            className={`ssw-btn ${mass === w ? "is-on" : ""}`}
            onClick={() => setMass(w)}
            aria-pressed={mass === w}
          >
            {w === 0 ? (cn ? "卸下" : "0g") : `${w}g`}
          </button>
        ))}
      </div>
    </div>
  );
}
