"use client";
import React, { useState } from "react";

const BUCKETS = [22, 34, 58, 72, 90, 84, 64, 48, 76, 52, 36, 26];
const RANGES: [number, number, string][] = [
  [0, 11, "全区间 0–12"],
  [2, 7, "高峰 3–8"],
  [6, 11, "后半段 7–12"],
];

export function QueryRangeBrushDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [preset, setPreset] = useState(1);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const [lo, hi, label] = RANGES[preset];
  const selectedSum = BUCKETS.slice(lo, hi + 1).reduce((a, b) => a + b, 0);

  return (
    <div
      className="rm-qrb"
      data-craft="query-range-brush"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={preset}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-qrb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-qrb,.rm-qrb[data-dark='true']){background:#111113;color:#F4F4F5}
        .qrb-card{width:70cqw;padding:3.4cqw 3.8cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:2.2cqw}
        :is([data-theme='dark'] .rm-qrb,.rm-qrb[data-dark='true']) .qrb-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .qrb-head{display:flex;justify-content:space-between;align-items:baseline}
        .qrb-head small{font:650 1.45cqw ui-monospace,monospace;letter-spacing:.08em;color:#71717A}
        .qrb-head b{font:700 2.6cqw ui-monospace,monospace;color:#E0311F}
        .qrb-plot{position:relative;height:18cqw;display:grid;grid-template-columns:repeat(12,1fr);gap:1.1cqw;align-items:end;padding:1cqw 0}
        .qrb-brush{position:absolute;top:0;bottom:0;border-radius:1cqw;background:rgba(224,49,31,.09);border-left:2px solid #E0311F;border-right:2px solid #E0311F;pointer-events:none;transition:left var(--ms) cubic-bezier(.22,1,.36,1),width var(--ms) cubic-bezier(.22,1,.36,1)}
        .qrb-col{border-radius:.5cqw;background:currentColor;opacity:.16;transition:opacity var(--ms) ease,background var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .qrb-col.is-in{background:#E0311F;opacity:.92}
        .qrb-row{display:flex;gap:1.4cqw}
        .qrb-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.85cqw 2.2cqw;border-radius:99px;font-size:1.7cqw;font-weight:600;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-qrb,.rm-qrb[data-dark='true']) .qrb-row button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .qrb-row button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-qrb,.rm-qrb[data-dark='true']) .qrb-row button[aria-pressed='true']{background:#F4F4F5;color:#111113}
      `}</style>

      <div className="qrb-card">
        <div className="qrb-head">
          <small>RANGE BRUSH · {label}</small>
          <b>{selectedSum} hits</b>
        </div>
        <div className="qrb-plot">
          <i
            className="qrb-brush"
            style={{
              left: `${(lo / 12) * 100}%`,
              width: `${((hi - lo + 1) / 12) * 100}%`,
            }}
            aria-hidden
          />
          {BUCKETS.map((v, i) => (
            <i
              key={i}
              className={"qrb-col" + (i >= lo && i <= hi ? " is-in" : "")}
              style={{ height: `${v}%` }}
            />
          ))}
        </div>
      </div>

      <div className="qrb-row">
        {RANGES.map((r, i) => (
          <button key={r[2]} type="button" aria-pressed={preset === i} onClick={() => setPreset(i)}>
            {r[2]}
          </button>
        ))}
      </div>
    </div>
  );
}
