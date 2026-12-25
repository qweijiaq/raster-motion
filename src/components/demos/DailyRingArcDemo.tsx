"use client";
import React, { useState } from "react";

export function DailyRingArcDemo({
  lang = "zh",
  sceneId = "light",
  duration = 520,
  thickness = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  thickness?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(160, Math.round(duration / speedScale));

  const stops = [30, 72, 100];
  const [idx, setIdx] = useState(1);
  const pct = stops[idx];

  return (
    <div
      className="rm-dra"
      data-craft="daily-ring-arc"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-dra{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.4cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-dra[data-dark="true"],[data-theme="dark"] .rm-dra{background:#111112;color:#F4F4F5}
        .rm-dra *{box-sizing:border-box}
        .dra-wrap{position:relative;width:34cqw;height:34cqw;display:grid;place-items:center}
        .dra-num{position:absolute;text-align:center;line-height:1}
        .dra-num strong{display:block;font-size:6.8cqw;font-weight:680;letter-spacing:-.03em}
        .dra-num span{display:block;margin-top:.8cqw;font-size:2.52cqw;opacity:.68;letter-spacing:.1em}
        .dra-tabs{display:flex;gap:1cqw}
        .dra-tabs button{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.68cqw;font-weight:580;padding:1.48cqw 2.2cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease}
        .dra-tabs button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-dra[data-dark="true"] .dra-tabs button[aria-pressed="true"],[data-theme="dark"] .rm-dra .dra-tabs button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-dra *{transition:none!important}}
      `}</style>

      <div className="dra-wrap">
        <svg
          viewBox="0 0 120 120"
          width="100%"
          height="100%"
          aria-hidden
          style={{ transform: "rotate(-90deg)" }}
        >
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth={thickness}
          />
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke={pct === 100 ? "#E0311F" : "currentColor"}
            strokeWidth={thickness}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${pct} 100`}
            style={{
              transition: `stroke-dasharray ${ms}ms var(--settle), stroke 220ms ease`,
            }}
          />
        </svg>
        <div className="dra-num" aria-live="polite">
          <strong>{pct}%</strong>
          <span>
            {pct === 100
              ? lang === "zh"
                ? "已达成"
                : "DONE"
              : lang === "zh"
                ? "今日进度"
                : "TODAY"}
          </span>
        </div>
      </div>

      <div className="dra-tabs">
        {stops.map((s, i) => (
          <button
            key={s}
            type="button"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
          >
            {s}%
          </button>
        ))}
      </div>
    </div>
  );
}
