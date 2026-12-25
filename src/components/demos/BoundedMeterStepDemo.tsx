"use client";
import React, { useState } from "react";

export function BoundedMeterStepDemo({
  lang = "zh",
  sceneId = "light",
  duration = 280,
  elastic = 8,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  elastic?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [val, setVal] = useState(3);
  const [bump, setBump] = useState(0);
  const step = (d: number) => {
    const next = val + d;
    if (next < 0 || next > 5) {
      setBump(d * elastic);
      window.setTimeout(() => setBump(0), 170);
      return;
    }
    setVal(next);
  };
  return (
    <div
      className="rm-bms"
      data-craft="bounded-meter-step"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-bms{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-bms[data-dark="true"],[data-theme="dark"] .rm-bms{background:#111112;color:#F4F4F5}
        .rm-bms *{box-sizing:border-box}
        .bms-card{display:flex;align-items:center;gap:2.6cqw;padding:2.2cqw 2.6cqw;border-radius:99px;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);transition:transform 200ms cubic-bezier(.34,1.5,.64,1)}
        .rm-bms[data-dark="true"] .bms-card,[data-theme="dark"] .rm-bms .bms-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .bms-btn{appearance:none;border:0;width:8.6cqw;height:8.6cqw;border-radius:50%;background:rgba(128,128,128,.12);color:inherit;font-size:3.6cqw;cursor:pointer;display:grid;place-items:center}
        .bms-bars{display:flex;gap:1.1cqw}
        .bms-seg{width:4.4cqw;height:2.2cqw;border-radius:99px;background:rgba(128,128,128,.16);transition:background-color ${ms}ms ease,transform ${ms}ms var(--settle)}
        .bms-seg[data-on="true"]{background:#E0311F;transform:scaleY(1.18)}
        @media(prefers-reduced-motion:reduce){.rm-bms *{transition:none!important}}
      `}</style>
      <div className="bms-card" style={{ transform: `translateX(${bump}px)` }}>
        <button
          type="button"
          className="bms-btn"
          onClick={() => step(-1)}
          aria-label={lang === "zh" ? "减少" : "Decrease"}
        >
          −
        </button>
        <div className="bms-bars" aria-live="polite">
          {[1, 2, 3, 4, 5].map((n) => (
            <i key={n} className="bms-seg" data-on={n <= val} />
          ))}
        </div>
        <button
          type="button"
          className="bms-btn"
          onClick={() => step(1)}
          aria-label={lang === "zh" ? "增加" : "Increase"}
        >
          +
        </button>
      </div>
    </div>
  );
}
