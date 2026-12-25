"use client";
import React, { useState } from "react";

export function BudgetThresholdBarDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  threshold = 80,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  threshold?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const [val, setVal] = useState(56);
  const over = val >= threshold;
  return (
    <div
      className="rm-btb"
      data-craft="budget-threshold-bar"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--btb-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-btb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-btb[data-dark="true"],[data-theme="dark"] .rm-btb{background:#111112;color:#F4F4F5}
        .rm-btb *{box-sizing:border-box}
        .btb-card{width:64cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.2cqw 4.6cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:2.6cqw}
        .rm-btb[data-dark="true"] .btb-card,[data-theme="dark"] .rm-btb .btb-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .btb-head{display:flex;justify-content:space-between;align-items:baseline}
        .btb-head strong{font-size:3.8cqw;font-weight:680}
        .btb-badge{font-size:2.52cqw;font-weight:620;padding:.45cqw 1.4cqw;border-radius:99px;background:rgba(128,128,128,.12)}
        .btb-badge[data-o="true"]{background:#E0311F;color:#FFFFFF}
        .btb-track{position:relative;height:2.4cqw;border-radius:99px;background:rgba(128,128,128,.14);overflow:hidden}
        .btb-fill{height:100%;border-radius:99px;background:#18181B;transition:width var(--btb-ms) var(--settle),background-color 200ms ease}
        .rm-btb[data-dark="true"] .btb-fill,[data-theme="dark"] .rm-btb .btb-fill{background:#F4F4F5}
        .btb-track[data-o="true"] .btb-fill{background:#E0311F}
        .btb-mark{position:absolute;top:0;bottom:0;width:2px;background:#E0311F;opacity:.55}
        .btb-tabs{display:flex;gap:1cqw}
        .btb-tabs button{appearance:none;min-height:7.35cqw;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-btb *{transition:none!important}}
      `}</style>
      <div className="btb-card">
        <div className="btb-head">
          <strong aria-live="polite">{val}%</strong>
          <span className="btb-badge" data-o={over}>
            {over
              ? lang === "zh"
                ? "超过阈值"
                : "Over Limit"
              : lang === "zh"
                ? "预算健康"
                : "On Track"}
          </span>
        </div>
        <div className="btb-track" data-o={over}>
          <div className="btb-fill" style={{ width: `${val}%` }} />
          <i
            className="btb-mark"
            style={{ left: `${threshold}%` }}
            aria-hidden
          />
        </div>
        <div className="btb-tabs">
          {[32, 56, 88].map((n) => (
            <button key={n} type="button" onClick={() => setVal(n)}>
              {n}%
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
