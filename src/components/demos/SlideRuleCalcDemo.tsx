"use client";
import { dragAxis } from "./wave-input";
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
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [factor, setFactor] = useState(
    Math.max(1, Math.min(5, Math.round(travel / 20) || 2)),
  );
  const xVal = 3;

  return (
    <div
      className="rm-rule"
      data-craft="slide-rule-calc"
      data-wave=""
      data-still={reducedMotion}
      data-dark={dark ? "true" : undefined}
      style={{ "--rule-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-rule{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-rule[data-dark="true"],[data-theme="dark"] .rm-rule{background:#111112;color:#F4F4F5}
        .rm-rule *{box-sizing:border-box}
        .rule-eq{font-size:4.6cqw;font-weight:630;letter-spacing:-.03em}
        .rule-eq b{color:#E0311F}
        .rule-rule{position:relative;width:70cqw;height:18cqw;background:#FFFFFF;border-radius:1.4cqw;border:0;box-shadow:0 1.8cqw 3.4cqw rgba(0,0,0,.1);overflow:hidden;display:flex;flex-direction:column;justify-content:center}
        .rm-rule[data-dark="true"] .rule-rule,[data-theme="dark"] .rm-rule .rule-rule{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .rule-row{display:flex;justify-content:space-around;font-size:2.76cqw;font-weight:650;padding:.8cqw 0;width:70cqw}
        .rule-cell{width:14cqw;text-align:center;flex:0 0 14cqw}
        .rule-slide{background:#F4F4F5;border-top:1px solid rgba(128,128,128,.2);border-bottom:1px solid rgba(128,128,128,.2);transition:transform var(--rule-ms) var(--settle)}
        .rm-rule[data-dark="true"] .rule-slide,[data-theme="dark"] .rm-rule .rule-slide{background:#27272A}
        .rule-cursor{position:absolute;top:0;bottom:0;left:50%;width:.45cqw;margin-left:0;background:#E0311F;box-shadow:0 0 0 1.8cqw rgba(224,49,31,.08);pointer-events:none}
        .rule-range{width:62cqw;accent-color:#E0311F;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-rule *{transition:none!important}}
      .rule-rule{width:70cqw;height:24cqw}.rule-row{font-size:3.5cqw}.rule-cursor{width:12cqw;translate:-50% 0;transform:none;background:color-mix(in srgb,var(--ink) 7%,transparent);border:0;box-shadow:none;border-radius:2cqw;top:1cqw;bottom:1cqw;pointer-events:none}
`}</style>
      <div className="rule-eq">
        {xVal} × {factor} = <b>{xVal * factor}</b>
      </div>
      <div
        className="rule-rule"
        {...dragAxis(cn ? "滑尺乘数" : "Factor", factor, 1, 5, setFactor)}
        aria-valuetext={factor + " × 3 = " + factor * 3}
      >
        <div
          className="rule-row"
          style={{
            justifyContent: "center",
            transform: `translateX(0px)`,
            transition: `transform var(--rule-ms) var(--settle)`,
          }}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} className="rule-cell">
              {n}
            </span>
          ))}
        </div>
        <div
          className="rule-row rule-slide"
          style={{ justifyContent: "center", transform: `translateX(0px)` }}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className="rule-cell"
              style={{ color: n === factor ? "#E0311F" : undefined }}
            >
              {n * xVal}
            </span>
          ))}
        </div>
        <div
          className="rule-cursor"
          style={{
            left: (factor - 0.5) * 20 + "%",
            transition: "left var(--rule-ms) var(--settle)",
          }}
        />
      </div>
      <div className="wave-hint">
        {cn ? "拖动刻度查看乘积" : "Drag the scale to multiply"}
      </div>
    </div>
  );
}
