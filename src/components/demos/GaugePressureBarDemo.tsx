"use client";
import React, { useState } from "react";

const PRESETS = [
  { label: "IDLE", val: 18 },
  { label: "NOMINAL", val: 56 },
  { label: "PEAK", val: 88 },
];

export function GaugePressureBarDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 460,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [val, setVal] = useState(56);
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));
  const deg = -90 + (val / 100) * 180;
  const isDanger = val >= 78;

  return (
    <div
      className="rm-gpb"
      data-craft="gauge-pressure-bar"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-gpb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-gpb,.rm-gpb[data-dark='true']){background:#111113;color:#F4F4F5}
        .gpb-card{width:64cqw;padding:3.8cqw 4cqw 3.2cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.24),inset 0 0 0 1px rgba(24,24,27,.08);display:flex;flex-direction:column;align-items:center;gap:1.4cqw}
        :is([data-theme='dark'] .rm-gpb,.rm-gpb[data-dark='true']) .gpb-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .gpb-svg{width:46cqw;height:auto;overflow:visible}
        .gpb-needle{transform-origin:100px 92px;transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1)}
        .gpb-read{display:flex;align-items:baseline;gap:1.2cqw}
        .gpb-read b{font:700 4.6cqw/1 ui-monospace,monospace;letter-spacing:-.03em;transition:color 180ms ease}
        .gpb-read small{font:650 1.6cqw ui-monospace,monospace;color:#71717A}
        .gpb-slider{width:56cqw;-webkit-appearance:none;appearance:none;height:3px;border-radius:99px;background:rgba(24,24,27,.16);outline:none;cursor:pointer}
        :is([data-theme='dark'] .rm-gpb,.rm-gpb[data-dark='true']) .gpb-slider{background:rgba(255,255,255,.2)}
        .gpb-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:2.8cqw;height:2.8cqw;border-radius:50%;background:#E0311F;border:2px solid #fff;box-shadow:0 2px 8px rgba(224,49,31,.45);cursor:pointer}
        .gpb-row{display:flex;gap:1.4cqw}
        .gpb-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.8cqw 2.2cqw;border-radius:99px;font:650 1.55cqw ui-monospace,monospace;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-gpb,.rm-gpb[data-dark='true']) .gpb-row button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .gpb-row button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-gpb,.rm-gpb[data-dark='true']) .gpb-row button[aria-pressed='true']{background:#F4F4F5;color:#111113}
      `}</style>

      <div className="gpb-card">
        <svg viewBox="0 0 200 108" className="gpb-svg" aria-label={`Pressure ${val} bar`}>
          <path d="M 20 92 A 80 80 0 0 1 180 92" fill="none" stroke="rgba(120,120,128,.2)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 156 36 A 80 80 0 0 1 180 92" fill="none" stroke="#E0311F" strokeWidth="10" strokeLinecap="round" opacity=".82" />
          {Array.from({ length: 11 }, (_, i) => {
            const a = -180 + i * 18;
            return (
              <line
                key={i}
                x1="100"
                y1="22"
                x2="100"
                y2={i % 2 === 0 ? "32" : "27"}
                stroke="currentColor"
                opacity={i >= 8 ? 0.95 : 0.45}
                strokeWidth={i % 2 === 0 ? "2" : "1"}
                transform={`rotate(${a + 90} 100 92)`}
              />
            );
          })}
          <g className="gpb-needle" style={{ transform: `rotate(${deg}deg)` }}>
            <line x1="100" y1="92" x2="100" y2="28" stroke="#E0311F" strokeWidth="3" strokeLinecap="round" />
          </g>
          <circle cx="100" cy="92" r="7" fill="currentColor" />
          <circle cx="100" cy="92" r="3" fill="#E0311F" />
        </svg>

        <div className="gpb-read">
          <b style={{ color: isDanger ? "#E0311F" : "inherit" }}>{val}</b>
          <small>BAR · {isDanger ? (lang === "zh" ? "预警" : "WARN") : lang === "zh" ? "正常" : "OK"}</small>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        aria-label={lang === "zh" ? "气压读数" : "Pressure"}
        className="gpb-slider"
      />

      <div className="gpb-row">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            aria-pressed={Math.abs(val - p.val) <= 2}
            onClick={() => setVal(p.val)}
          >
            {p.label} · {p.val}
          </button>
        ))}
      </div>
    </div>
  );
}
