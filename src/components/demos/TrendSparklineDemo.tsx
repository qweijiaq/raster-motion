"use client";
import React, { useState } from "react";

const PTS = [28, 42, 36, 58, 52, 76, 68, 88, 72, 92];

export function TrendSparklineDemo({
  lang = "zh",
  sceneId = "light",
  duration = 260,
  radius = 6,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  radius?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));

  const [idx, setIdx] = useState(7);
  const w = 240;
  const h = 84;
  const padX = 10;
  const coords = PTS.map((v, i) => ({
    x: padX + (i / (PTS.length - 1)) * (w - padX * 2),
    y: h - 10 - (v / 100) * (h - 22),
    v,
  }));
  const d = coords
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const cur = coords[idx];

  return (
    <div
      className="rm-tsk"
      data-craft="trend-sparkline"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-tsk{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-tsk[data-dark="true"],[data-theme="dark"] .rm-tsk{background:#111112;color:#F4F4F5}
        .rm-tsk *{box-sizing:border-box}
        .tsk-card{width:68cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.4cqw 4.8cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;gap:2.6cqw}
        .rm-tsk[data-dark="true"] .tsk-card,[data-theme="dark"] .rm-tsk .tsk-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .tsk-head{display:flex;justify-content:space-between;align-items:baseline}
        .tsk-head strong{font-size:4.6cqw;font-weight:680;letter-spacing:-.025em}
        .tsk-head span{font-size:2.64cqw;opacity:.68;font-weight:540}
        .tsk-plot{cursor:crosshair;touch-action:none}
        @media(prefers-reduced-motion:reduce){.rm-tsk *{transition:none!important}}
      `}</style>

      <div className="tsk-card">
        <div className="tsk-head" aria-live="polite">
          <strong>{cur.v}.4</strong>
          <span>
            {lang === "zh" ? `第 ${idx + 1} 周读数` : `Week ${idx + 1}`}
          </span>
        </div>

        <svg
          className="tsk-plot"
          role="slider"
          tabIndex={0}
          aria-label={lang === "zh" ? "趋势取样" : "Trend sample"}
          aria-valuemin={1}
          aria-valuemax={PTS.length}
          aria-valuenow={idx + 1}
          aria-valuetext={String(PTS[idx])}
          onKeyDown={(e) => {
            if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
              e.preventDefault();
              setIdx(
                e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? PTS.length - 1
                    : Math.min(
                        PTS.length - 1,
                        Math.max(0, idx + (e.key === "ArrowLeft" ? -1 : 1)),
                      ),
              );
            }
          }}
          viewBox={`0 0 ${w} ${h}`}
          width="100%"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const frac = Math.max(
              0,
              Math.min(1, (e.clientX - r.left) / r.width),
            );
            setIdx(Math.round(frac * (PTS.length - 1)));
          }}
          onPointerDown={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const frac = Math.max(
              0,
              Math.min(1, (e.clientX - r.left) / r.width),
            );
            setIdx(Math.round(frac * (PTS.length - 1)));
          }}
        >
          <path
            d={d}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1={cur.x}
            y1="4"
            x2={cur.x}
            y2={h - 4}
            stroke="#E0311F"
            strokeOpacity="0.35"
            strokeDasharray="3 3"
            style={{
              transition: `x1 ${ms}ms var(--settle), x2 ${ms}ms var(--settle)`,
            }}
          />
          <circle
            cx={cur.x}
            cy={cur.y}
            r={radius}
            fill="#E0311F"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            style={{
              transition: `cx ${ms}ms var(--settle), cy ${ms}ms var(--settle)`,
            }}
          />
        </svg>
      </div>
    </div>
  );
}
