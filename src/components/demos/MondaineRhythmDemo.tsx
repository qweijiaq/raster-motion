"use client";

import React, { useId, useState } from "react";
import type { Lang } from "@/lib/preferences";

export interface MondaineRhythmDemoProps {
  lang: Lang;
  sceneId: string;
  cycleDuration: number;
  pausePercent: number;
  speedScale?: number;
  reducedMotion?: boolean;
  compact?: boolean;
}

export function MondaineRhythmDemo({
  lang,
  sceneId,
  cycleDuration,
  pausePercent,
  speedScale = 1,
  reducedMotion = false,
  compact = false,
}: MondaineRhythmDemoProps) {
  const [paused, setPaused] = useState(false);
  const [minutes, setMinutes] = useState(0);
  const uid = useId().replace(/:/g, "");
  const effectiveCycle = Math.round(cycleDuration / speedScale);
  const moveEnd = 100 - pausePercent;
  const animRot = `rm-dial-${uid}`;
  const animMin = `rm-min-${uid}`;
  const animBar = `rm-rail-${uid}`;
  const isRail = sceneId === "rail";

  return (
    <div
      className={`dial relative w-full h-full flex flex-col items-center justify-center bg-[var(--bg-stage)] text-[var(--ink-primary)] overflow-hidden ${
        compact ? "p-6" : "p-9"
      }`}
    >
      <style>{`
        @keyframes ${animRot} {
          0% { transform: rotate(0deg); }
          ${moveEnd}% { transform: rotate(360deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes ${animMin} {
          0%, ${Math.max(90, Math.min(96, moveEnd))}% { transform: rotate(0deg); animation-timing-function:cubic-bezier(.32,.04,.2,1); }
          98.2% { transform: rotate(6.38deg); }
          100% { transform: rotate(6deg); }
        }
        @keyframes ${animBar} {
          0% { transform: scaleX(0); }
          ${moveEnd}% { transform: scaleX(1); }
          100% { transform: scaleX(1); }
        }
      `}</style>

      {!isRail ? (
        <svg
          viewBox="0 0 220 220"
          className="clock"
          aria-label={
            lang === "zh" ? "瑞士铁路钟停顿节拍" : "Swiss railway clock"
          }
        >
          <defs>
            <linearGradient id={uid + "rim"} x2=".7" y2="1">
              {["#fcfcfa", "#aaa9a6", "#fff", "#777975", "#d3d3cf"].map(
                (c, i) => (
                  <stop key={c} offset={i / 4} stopColor={c} />
                ),
              )}
            </linearGradient>
            <radialGradient id={uid + "face"} cx=".52" cy=".52" r=".53">
              <stop offset=".76" stopColor="#fffef9" />
              <stop offset=".87" stopColor="#f4f3ef" />
              <stop offset=".94" stopColor="#bdbcb7" />
            </radialGradient>
          </defs>
          <circle cx="110" cy="110" r="109" fill={`url(#${uid}rim)`} />
          <circle cx="110" cy="110" r="104" fill={`url(#${uid}face)`} />
          <circle
            cx="110"
            cy="110"
            r="104"
            fill="none"
            stroke="#2D2D32"
            strokeWidth="1.4"
          />
          {Array.from({ length: 60 }).map((_, i) => {
            const major = i % 5 === 0;
            return (
              <line
                key={i}
                x1="110"
                y1="16"
                x2="110"
                y2={major ? "36" : "23"}
                stroke="#111111"
                strokeWidth={major ? "5.5" : "1.6"}
                transform={`rotate(${i * 6} 110 110)`}
              />
            );
          })}
          {/* Hour hand */}
          <text
            x="110"
            y="139"
            textAnchor="middle"
            fill="#191919"
            fontSize="7"
            letterSpacing="1"
            fontWeight="700"
          >
            ZÜRICH
          </text>
          <line
            transform={`rotate(${minutes / 2} 110 110)`}
            x1="110"
            y1="126"
            x2="58"
            y2="79"
            stroke="#111111"
            strokeWidth="8"
          />
          {/* Minute hand that snaps forward with subtle mechanical detent */}
          <g transform={`rotate(${minutes * 6} 110 110)`}>
            <g
              onAnimationIteration={() => setMinutes((m) => (m + 1) % 720)}
              style={{
                transformOrigin: "110px 110px",
                animation: reducedMotion
                  ? "none"
                  : `${animMin} ${effectiveCycle}ms linear infinite`,
                animationPlayState: paused ? "paused" : "running",
              }}
            >
              <line
                x1="110"
                y1="130"
                x2="174"
                y2="61"
                stroke="#111111"
                strokeWidth="5.5"
              />
            </g>
          </g>
          {/* Iconic Swiss red paddle second hand */}
          <g
            style={{
              transformOrigin: "110px 110px",
              animation: reducedMotion
                ? "none"
                : `${animRot} ${effectiveCycle}ms linear infinite`,
              animationPlayState: paused ? "paused" : "running",
            }}
          >
            <line
              x1="110"
              y1="138"
              x2="110"
              y2="42"
              stroke="#E62E00"
              strokeWidth="3.2"
            />
            <circle cx="110" cy="42" r="9.5" fill="#E62E00" />
            <circle cx="110" cy="110" r="4" fill="#111111" />
          </g>
        </svg>
      ) : (
        <div className="w-full max-w-[420px] space-y-6">
          <div className="text-[48px] sm:text-[56px] font-mono-tabular font-semibold tracking-[-0.04em]">
            00:58.5
          </div>
          <div className="relative w-full h-2.5 bg-[#242428] overflow-hidden">
            <div
              className="absolute inset-0 bg-[#E62E00] origin-left"
              style={{
                transform: reducedMotion ? "scaleX(1)" : "scaleX(0)",
                animation: reducedMotion
                  ? "none"
                  : `${animBar} ${effectiveCycle}ms linear infinite`,
                animationPlayState: paused ? "paused" : "running",
              }}
            />
          </div>
          <div className="flex justify-between text-[10.5px] font-mono-tabular text-[var(--ink-secondary)]">
            <span>{lang === "zh" ? "匀速推进" : "SWEEP"}</span>
            <span>
              {lang === "zh"
                ? `停顿 ${pausePercent}%`
                : `HOLD ${pausePercent}%`}
            </span>
          </div>
        </div>
      )}

      <button
        type="button"
        disabled={reducedMotion}
        aria-label={
          paused
            ? lang === "zh"
              ? "继续"
              : "Play"
            : lang === "zh"
              ? "暂停"
              : "Pause"
        }
        onClick={() => setPaused((p) => !p)}
        className="clock-toggle"
      >
        <svg viewBox="0 0 20 20" width="16" fill="currentColor" aria-hidden>
          <path d={paused ? "M5 3v14l12-7Z" : "M5 4h3v12H5zm7 0h3v12h-3z"} />
        </svg>
      </button>
    </div>
  );
}
