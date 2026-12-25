"use client";
import { dragAxis } from "./wave-input";
import React, { useState } from "react";

const BARS = [18, 28, 42, 68, 92, 84, 62, 74, 56, 38, 24, 16];

export function RangePriceHistogramDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  gap = 20,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  gap?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [range, setRange] = useState<[number, number]>([2, 8]);
  void sceneId;
  const split = ((range[0] + range[1]) * 50) / 11;
  const unit = Math.max(1, gap);
  const matches = (pair: number[]) => pair.every((v, i) => v === range[i]);

  const presets: [number, number][] = [
    [0, 4],
    [2, 8],
    [5, 11],
  ];

  return (
    <div
      className="rm-rph"
      data-craft="range-price-histogram"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--rph-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-rph{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-rph{background:#111112;color:#F4F4F5}
        .rm-rph *{box-sizing:border-box}
        .rph-card{width:70cqw;background:#FFFFFF;border-radius:2.4cqw;border:0;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);padding:4cqw}
        [data-theme="dark"] .rph-card{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .rph-head{display:flex;justify-content:space-between;font-size:2.96cqw;font-weight:700;margin-bottom:2.4cqw}
        .rph-head span{color:#E0311F}
        .rph-bars{display:flex;align-items:flex-end;gap:1.1cqw;height:20cqw;padding-bottom:.8cqw;border-bottom:2px solid rgba(128,128,128,.2)}
        .rph-bar{flex:1;border-radius:.7cqw .7cqw 0 0;transition:background-color var(--rph-ms) ease,opacity var(--rph-ms) ease,transform var(--rph-ms) var(--settle)}
        .rph-row{display:flex;gap:1.4cqw}
        .rph-btn{min-height:8cqw;appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;font-size:2.7cqw;font-weight:620;padding:.85cqw 2cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .rph-btn{background:#27272A;color:#F4F4F5}
        .rph-btn.is-on{background:#18181B;color:#FFFFFF;border-color:#18181B}
        [data-theme="dark"] .rph-btn.is-on{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-rph *{transition:none!important}}
      .rph-bars{border:0}.rph-rail{margin:0 2.1cqw;position:relative;height:9cqw}.rph-limit{position:absolute;inset:0;display:flex;align-items:center}.rph-rail:before,.rph-rail i{position:absolute;content:"";height:.7cqw;top:4.15cqw;background:var(--ink);border-radius:1cqw}.rph-rail:before{left:0;right:0;opacity:.12}.rph-limit b{position:absolute;translate:-50% 0;width:5cqw;height:5cqw;border-radius:50%;box-shadow:0 .7cqw 1.3cqw #0002;background:var(--ink)}.rph-limit:is(:focus-visible,[data-grab]) b{background:var(--signal);scale:1.1}.rph-rail b,.rph-rail i{transition:left var(--rph-ms) var(--settle),right var(--rph-ms) var(--settle)}.rph-rail:has([data-grab]) *{transition:none}.rm-rph .rph-btn{border:0}.rm-rph .rph-btn.is-on{background:var(--ink);color:var(--paper)}
.rph-head span{color:var(--signal-ink)}
`}</style>
      <div className="rph-card">
        <div className="rph-head">
          <div>{cn ? "价格区间" : "Price band"}</div>
          <span>
            ${(range[0] + 1) * unit} – ${(range[1] + 1) * unit}
          </span>
        </div>
        <div className="rph-bars">
          {BARS.map((h, i) => {
            const on = i >= range[0] && i <= range[1];
            return (
              <div
                key={i}
                className="rph-bar"
                style={{
                  height: `${h}%`,
                  background: on ? "#E0311F" : "#A1A1AA",
                  opacity: on ? 1 : 0.25,
                  transform: on ? "scaleY(1)" : "scaleY(0.92)",
                  transformOrigin: "bottom",
                }}
              />
            );
          })}
        </div>
        <div className="rph-rail">
          <i
            style={{
              left: (range[0] * 100) / 11 + "%",
              right: ((11 - range[1]) * 100) / 11 + "%",
            }}
          />
          {range.map((x, i) => {
            const name = i
              ? cn
                ? "最高价"
                : "Upper price"
              : cn
                ? "最低价"
                : "Lower price";
            const update = (v: number) =>
              setRange(([lo, hi]) =>
                i ? [lo, Math.max(lo + 1, v)] : [Math.min(v, hi - 1), hi],
              );
            return (
              <div
                key={i}
                className="rph-limit"
                {...dragAxis(name, x, 0, 11, update)}
                aria-valuemin={i ? range[0] + 1 : 0}
                aria-valuemax={i ? 11 : range[1] - 1}
                aria-valuetext={"$" + (x + 1) * unit}
                style={{
                  clipPath: i
                    ? `inset(0 -8% 0 ${split}%)`
                    : `inset(0 ${100 - split}% 0 -8%)`,
                }}
              >
                <b style={{ left: (x * 100) / 11 + "%" }} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="rph-row">
        {presets.map((p, idx) => (
          <button
            key={idx}
            type="button"
            className={`rph-btn ${matches(p) ? "is-on" : ""}`}
            aria-pressed={matches(p)}
            onClick={() => setRange(p)}
          >
            ${(p[0] + 1) * unit}–${(p[1] + 1) * unit}
          </button>
        ))}
      </div>
    </div>
  );
}
