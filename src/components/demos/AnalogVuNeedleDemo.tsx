"use client";
import React, { useState } from "react";
import { dragAxis } from "./wave-input";
export function AnalogVuNeedleDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  overshoot = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [db, set] = useState(-6);
  const levels = [-20, -6, 0, 3];
  const arc = (n: number) => -64 + ((n + 20) * 128) / 23;
  return (
    <div
      data-craft="analog-vu-needle"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.meterproof{width:62cqw;padding:2cqw 2cqw 2.5cqw;border-radius:2.8cqw;box-shadow:var(--lift-shadow);background:#f5f0e6;color:#1c1c1f;text-align:center;font-size:3.3cqw;font-weight:620}`}</style>

      <div
        className="meterproof"
        {...dragAxis(cn ? "指针读数" : "VU level", db, -20, 3, set)}
        aria-valuetext={db + " dB"}
      >
        <svg viewBox="0 0 144 82" width="100%" aria-hidden>
          {Array.from({ length: 24 }, (_, i) => (
            <g key={i} transform={`rotate(${arc(i - 20)} 72 68)`}>
              <path
                d={i % 5 === 0 || i === 23 ? "M72 11V20" : "M72 11V15"}
                stroke={i >= 20 ? "#c3351b" : "#202023"}
                strokeWidth="1.5"
              />
            </g>
          ))}
          <text x="72" y="39" fontSize="8" fontWeight="650" textAnchor="middle">
            VU
          </text>
          <path
            d="M72 68V10"
            stroke="#da331d"
            strokeWidth="2"
            style={{
              transformOrigin: "72px 68px",
              transform: `rotate(${arc(db)}deg)`,
              transition: `transform ${ms * 1.4}ms cubic-bezier(.22,.86,.26,${1 + overshoot / 100})`,
            }}
          />
          <circle cx="72" cy="68" r="4" />
        </svg>
        <output>
          {db > 0 ? "+" : ""}
          {db} dB
        </output>
      </div>
      <div className="wave-row">
        {levels.map((n) => (
          <button
            type="button"
            className="wave-key"
            key={n}
            aria-pressed={db === n}
            onClick={() => set(n)}
          >
            {n > 0 ? "+" : ""}
            {n} dB
          </button>
        ))}
      </div>
    </div>
  );
}
