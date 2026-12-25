"use client";
import React, { useState } from "react";

export function GaugeMeterDemo({
  lang = "zh",
  sceneId = "paper",
  duration = 480,
  overshoot = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));

  const stops = [20, 62, 92];
  const [idx, setIdx] = useState(1);
  const value = stops[idx];
  const deg = -90 + (value / 100) * 180;
  const springY = (1 + overshoot / 35).toFixed(2);

  return (
    <div
      className="rm-gm"
      data-craft="gauge-meter"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-gm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.8cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-gm[data-dark="true"],[data-theme="dark"] .rm-gm{background:#111112;color:#F4F4F5}
        .rm-gm *{box-sizing:border-box}
        .gm-dial{width:54cqw;height:31cqw;position:relative}
        .gm-read{text-align:center;font-size:5.8cqw;font-weight:680;letter-spacing:-.03em;line-height:1;margin-bottom:1.2cqw}
        .gm-read small{font-size:2.96cqw;opacity:.45;font-weight:560;margin-left:.4cqw}
        .gm-stops{display:flex;gap:1.2cqw}
        .gm-stops button{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.76cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 160ms ease,color 160ms ease,transform 140ms ease}
        .gm-stops button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-gm[data-dark="true"] .gm-stops button[aria-pressed="true"],[data-theme="dark"] .rm-gm .gm-stops button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        .gm-stops button:active{transform:scale(.94)}
        @media(prefers-reduced-motion:reduce){.rm-gm *{transition:none!important}}
      `}</style>

      <div className="gm-dial">
        <svg viewBox="0 0 200 116" width="100%" height="100%" aria-hidden>
          <path
            d="M 22 104 A 78 78 0 0 1 178 104"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 22 104 A 78 78 0 0 1 178 104"
            fill="none"
            stroke={value >= 85 ? "#E0311F" : "currentColor"}
            strokeWidth="12"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${value} 100`}
            style={{
              transition: `stroke-dasharray ${ms}ms cubic-bezier(.34,${springY},.64,1), stroke 220ms ease`,
            }}
          />
          <g
            style={{
              transformOrigin: "100px 104px",
              transform: `rotate(${deg}deg)`,
              transition: `transform ${ms}ms cubic-bezier(.34,${springY},.64,1)`,
            }}
          >
            <line
              x1="100"
              y1="104"
              x2="100"
              y2="38"
              stroke="#E0311F"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="100" cy="104" r="6.5" fill="currentColor" />
          </g>
        </svg>
      </div>

      <div className="gm-read" aria-live="polite">
        {value}
        <small>%</small>
      </div>

      <div className="gm-stops">
        {(lang === "zh"
          ? ["低载", "均衡", "峰值"]
          : ["Idle", "Load", "Peak"]
        ).map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
