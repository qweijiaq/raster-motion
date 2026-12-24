"use client";
import React, { useState } from "react";

export function SlideRuleCalcDemo({
  lang = "zh",
  sceneId = "classic",
  duration = 300,
  travel = 50,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const [factor, setFactor] = useState(Math.max(1, Math.min(5, Math.round(travel / 20) || 2)));
  const xVal = 3;

  return (
    <div className="rm-src" data-dark={dark ? "true" : undefined} style={{ "--src-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-src{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-src[data-dark="true"],[data-theme="dark"] .rm-src{background:#111112;color:#F4F4F5}
        .rm-src *{box-sizing:border-box}
        .src-eq{font-size:4.6cqw;font-weight:720;letter-spacing:-.03em}
        .src-eq b{color:#E0311F}
        .src-rule{position:relative;width:78cqw;height:18cqw;background:#FFFFFF;border-radius:1.4cqw;border:1px solid rgba(0,0,0,.08);box-shadow:0 1.8cqw 3.4cqw rgba(0,0,0,.1);overflow:hidden;display:flex;flex-direction:column;justify-content:center}
        .rm-src[data-dark="true"] .src-rule,[data-theme="dark"] .rm-src .src-rule{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .src-row{display:flex;justify-content:space-around;font-size:2.1cqw;font-weight:650;padding:.8cqw 0;width:78cqw}
        .src-cell{width:14cqw;text-align:center;flex:0 0 14cqw}
        .src-slide{background:#F4F4F5;border-top:1px solid rgba(128,128,128,.2);border-bottom:1px solid rgba(128,128,128,.2);transition:transform var(--src-ms) cubic-bezier(.22,1,.36,1)}
        .rm-src[data-dark="true"] .src-slide,[data-theme="dark"] .rm-src .src-slide{background:#27272A}
        .src-cursor{position:absolute;top:0;bottom:0;left:50%;width:.45cqw;margin-left:-.225cqw;background:#E0311F;box-shadow:0 0 0 1.8cqw rgba(224,49,31,.08);pointer-events:none}
        .src-range{width:62cqw;accent-color:#E0311F;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-src *{transition:none!important}}
      `}</style>
      <div className="src-eq">{xVal} × {factor} = <b>{xVal * factor}</b></div>
      <div className="src-rule">
        <div className="src-row" style={{ justifyContent: "flex-start", transform: `translateX(${39 - (factor - 0.5) * 14}cqw)`, transition: `transform var(--src-ms) cubic-bezier(.22,1,.36,1)` }}>
          {[1, 2, 3, 4, 5].map((n) => <span key={n} className="src-cell">{n}</span>)}
        </div>
        <div className="src-row src-slide" style={{ justifyContent: "flex-start", transform: `translateX(${39 - (factor - 0.5) * 14}cqw)` }}>
          {[1, 2, 3, 4, 5].map((n) => <span key={n} className="src-cell" style={{ color: n === factor ? "#E0311F" : undefined }}>{n * xVal}</span>)}
        </div>
        <div className="src-cursor" />
      </div>
      <input type="range" className="src-range" min={1} max={5} step={1} value={factor} onChange={(e) => setFactor(Number(e.target.value))} aria-label={cn ? "滑尺乘数" : "Slide rule factor"} />
    </div>
  );
}
