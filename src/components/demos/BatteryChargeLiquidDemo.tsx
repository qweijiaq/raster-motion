"use client";
import React, { useState } from "react";

const LEVELS = [18, 54, 92];

export function BatteryChargeLiquidDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 520,
  amp = 20,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  amp?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [pct, setPct] = useState(54);
  const color = pct < 25 ? "#E0311F" : pct < 65 ? "#D97706" : "#16A34A";
  void sceneId;
  void amp;

  return (
    <div className="rm-bcl" style={{ "--bcl-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-bcl{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-bcl{background:#111112;color:#F4F4F5}
        .rm-bcl *{box-sizing:border-box}
        .bcl-shell{display:flex;align-items:center;gap:1.2cqw}
        .bcl-body{position:relative;width:54cqw;height:24cqw;border-radius:4cqw;border:.9cqw solid #18181B;background:#FFFFFF;padding:1.4cqw;overflow:hidden;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1)}
        [data-theme="dark"] .bcl-body{border-color:#F4F4F5;background:#1E1E20}
        .bcl-fill{height:100%;border-radius:2.4cqw;transition:width var(--bcl-ms) cubic-bezier(.22,1,.36,1),background-color var(--bcl-ms) ease}
        .bcl-cap{width:2.6cqw;height:9cqw;border-radius:0 1.2cqw 1.2cqw 0;background:#18181B}
        [data-theme="dark"] .bcl-cap{background:#F4F4F5}
        .bcl-pct{position:absolute;inset:0;display:grid;place-items:center;font-size:6cqw;font-weight:760;color:#18181B;text-shadow:0 0 1.4cqw rgba(255,255,255,.85)}
        [data-theme="dark"] .bcl-pct{color:#FFFFFF;text-shadow:0 0 1.4cqw rgba(0,0,0,.6)}
        .bcl-row{display:flex;gap:1.4cqw}
        .bcl-btn{appearance:none;border:1px solid rgba(128,128,128,.2);background:#FFFFFF;color:#18181B;font:inherit;font-size:2cqw;font-weight:620;padding:.85cqw 2.2cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .bcl-btn{background:#27272A;color:#F4F4F5}
        .bcl-btn.is-on{background:#18181B;color:#FFFFFF;border-color:#18181B}
        [data-theme="dark"] .bcl-btn.is-on{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-bcl *{transition:none!important}}
      `}</style>
      <div className="bcl-shell">
        <div className="bcl-body">
          <div className="bcl-fill" style={{ width: `${pct}%`, background: color }} />
          <div className="bcl-pct">{pct}%</div>
        </div>
        <div className="bcl-cap" />
      </div>
      <div className="bcl-row">
        {LEVELS.map((l) => (
          <button key={l} type="button" className={`bcl-btn ${pct === l ? "is-on" : ""}`} onClick={() => setPct(l)}>
            {cn ? `${l}% 电量` : `${l}%`}
          </button>
        ))}
      </div>
    </div>
  );
}
