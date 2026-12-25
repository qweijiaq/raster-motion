"use client";
import React, { useState } from "react";

export function OdometerCounterDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
  stagger = 40,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);
  const presets = ["2026", "4812", "9600"];
  const [idx, setIdx] = useState(0);
  const digits = presets[idx].split("").map(Number);
  return (
    <div
      className="rm-oc"
      data-craft="odometer-counter"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--oc-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-oc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-oc[data-dark="true"],[data-theme="dark"] .rm-oc{background:#111112;color:#F4F4F5}
        .rm-oc *{box-sizing:border-box}
        .oc-win{display:flex;gap:1cqw;padding:2.6cqw 4.2cqw;border-radius:3.2cqw;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.12)}
        .rm-oc[data-dark="true"] .oc-win,[data-theme="dark"] .rm-oc .oc-win{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .oc-col{height:12cqw;width:7.2cqw;overflow:hidden}
        .oc-strip{display:flex;flex-direction:column;align-items:center;transition:transform var(--oc-ms) var(--settle)}
        .oc-digit{height:12cqw;line-height:12cqw;font-size:9.2cqw;font-weight:700;letter-spacing:-.04em}
        .oc-tabs{display:flex;gap:1cqw}
        .oc-tabs button{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.72cqw;font-weight:580;padding:1.48cqw 2.2cqw;border-radius:99px;cursor:pointer}
        .oc-tabs button[aria-pressed="true"]{background:#E0311F;color:#FFFFFF}
        @media(prefers-reduced-motion:reduce){.rm-oc *{transition:none!important}}
      `}</style>
      <div className="oc-win" aria-live="polite">
        {digits.map((d, i) => (
          <div key={i} className="oc-col">
            <div
              className="oc-strip"
              style={{
                transform: `translateY(${-d * 12}cqw)`,
                transitionDelay: `${i * stg}ms`,
              }}
            >
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className="oc-digit">
                  {n}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div
        className="oc-tabs"
        role="group"
        aria-label={lang === "zh" ? "切换数字" : "Change number"}
      >
        {presets.map((p, i) => (
          <button
            key={p}
            type="button"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
