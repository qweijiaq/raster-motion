"use client";
import React, { useState } from "react";

const PAIRS = [
  { left: "A", right: "V", ideal: -48 },
  { left: "T", right: "o", ideal: -36 },
  { left: "W", right: "a", ideal: -40 },
] as const;

export function TypeKerningPairDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 280,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [pairIdx, setPairIdx] = useState(0);
  const [kern, setKern] = useState(-48);
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const cur = PAIRS[pairIdx];
  const delta = Math.abs(kern - cur.ideal);
  const balanced = delta <= 10;

  return (
    <div
      className="rm-tkp"
      data-craft="type-kerning-pair"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-tkp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-tkp,.rm-tkp[data-dark='true']){background:#111113;color:#F4F4F5}
        .tkp-top{width:66cqw;display:flex;justify-content:space-between;align-items:center;font:650 1.55cqw ui-monospace,monospace}
        .tkp-badge{padding:.4cqw 1.4cqw;border-radius:99px;font-size:1.45cqw}
        .tkp-stage{position:relative;width:66cqw;height:28cqw;border-radius:1.8cqw;background:#fff;color:#18181B;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 16px 32px -18px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-tkp,.rm-tkp[data-dark='true']) .tkp-stage{background:#1A1A1E;color:#F4F4F5;box-shadow:0 18px 36px -18px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.1)}
        .tkp-stage::before{content:"";position:absolute;left:8%;right:8%;bottom:5.8cqw;height:1px;background:rgba(224,49,31,.28)}
        .tkp-pair{display:flex;align-items:baseline;font-size:18cqw;font-weight:750;line-height:1;position:relative}
        .tkp-gap{width:1px;height:15cqw;background:transparent;position:relative;display:inline-flex;align-items:center;justify-content:center;transition:margin var(--ms) cubic-bezier(.22,1,.36,1)}
        .tkp-gap i{position:absolute;width:2px;height:16cqw;background:rgba(224,49,31,.45)}
        .tkp-slider-row{width:66cqw;display:flex;align-items:center;gap:2cqw}
        .tkp-slider{flex:1;-webkit-appearance:none;appearance:none;height:3px;border-radius:99px;background:rgba(24,24,27,.16);outline:none;cursor:pointer}
        :is([data-theme='dark'] .rm-tkp,.rm-tkp[data-dark='true']) .tkp-slider{background:rgba(255,255,255,.2)}
        .tkp-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:2.8cqw;height:2.8cqw;border-radius:50%;background:#E0311F;border:2px solid #fff;box-shadow:0 2px 8px rgba(224,49,31,.45);cursor:pointer}
        .tkp-val{font:700 2cqw ui-monospace,monospace;min-width:9cqw;text-align:right;color:#E0311F}
        .tkp-row{display:flex;gap:1.4cqw;align-items:center}
        .tkp-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.8cqw 2cqw;border-radius:99px;font:650 1.65cqw ui-monospace,monospace;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-tkp,.rm-tkp[data-dark='true']) .tkp-row button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .tkp-row button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-tkp,.rm-tkp[data-dark='true']) .tkp-row button[aria-pressed='true']{background:#F4F4F5;color:#111113}
      `}</style>

      <div className="tkp-top">
        <span>OPTICAL KERNING · {cur.left}{cur.right}</span>
        <span
          className="tkp-badge"
          style={{
            background: balanced ? "rgba(21,128,61,.12)" : "rgba(224,49,31,.12)",
            color: balanced ? "#15803D" : "#E0311F",
          }}
        >
          {balanced ? (lang === "zh" ? "光学均衡 ✓" : "BALANCED") : lang === "zh" ? `偏离 ${delta}` : `OFF ${delta}`}
        </span>
      </div>

      <div className="tkp-stage">
        <div className="tkp-pair">
          <span>{cur.left}</span>
          <span
            className="tkp-gap"
            style={{ marginLeft: `${kern * 0.08}cqw` }}
            aria-hidden
          >
            <i />
          </span>
          <span>{cur.right}</span>
        </div>
      </div>

      <div className="tkp-slider-row">
        <input
          type="range"
          min={-80}
          max={40}
          value={kern}
          onChange={(e) => setKern(Number(e.target.value))}
          aria-label={lang === "zh" ? "字偶距数值" : "Kerning value"}
          className="tkp-slider"
        />
        <span className="tkp-val">{kern > 0 ? `+${kern}` : kern} u</span>
      </div>

      <div className="tkp-row">
        {PAIRS.map((p, i) => (
          <button
            key={p.left + p.right}
            type="button"
            aria-pressed={i === pairIdx}
            onClick={() => {
              setPairIdx(i);
              setKern(p.ideal);
            }}
          >
            {p.left}{p.right}
          </button>
        ))}
        <button type="button" onClick={() => setKern(0)}>
          0
        </button>
      </div>
    </div>
  );
}
