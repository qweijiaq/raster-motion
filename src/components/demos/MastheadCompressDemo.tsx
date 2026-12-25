"use client";
import React, { useState } from "react";

export function MastheadCompressDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  lift = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const [compact, setCompact] = useState(false);
  return (
    <div
      className="rm-mc"
      data-craft="masthead-compress"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--mc-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-mc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-mc[data-dark="true"],[data-theme="dark"] .rm-mc{background:#111112;color:#F4F4F5}
        .rm-mc *{box-sizing:border-box}
        .mc-win{width:62cqw;height:44cqw;border-radius:3.6cqw;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);overflow:hidden;display:flex;flex-direction:column}
        .rm-mc[data-dark="true"] .mc-win,[data-theme="dark"] .rm-mc .mc-win{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .mc-head{padding:3.4cqw 4cqw;border-bottom:1px solid rgba(128,128,128,.12);display:flex;align-items:center;justify-content:space-between;transition:height var(--mc-ms) var(--settle),padding var(--mc-ms) var(--settle)}
        .mc-win[data-c="false"] .mc-head{height:20cqw;align-items:flex-end}
        .mc-win[data-c="true"] .mc-head{height:10cqw;padding:0 4cqw}
        .mc-head strong{font-weight:700;letter-spacing:-.03em;transition:font-size var(--mc-ms) var(--settle)}
        .mc-win[data-c="false"] .mc-head strong{font-size:6.2cqw}
        .mc-win[data-c="true"] .mc-head strong{font-size:3.36cqw}
        .mc-btn{appearance:none;min-height:7.35cqw;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.6cqw;font-weight:600;padding:1.48cqw 1.9cqw;border-radius:99px;cursor:pointer}
        .mc-body{padding:3.4cqw 4cqw;display:flex;flex-direction:column;gap:1.8cqw;transition:transform var(--mc-ms) var(--settle)}
        .mc-win[data-c="true"] .mc-body{transform:translateY(-${Math.min(lift, 14)}px)}
        .mc-body i{height:2.1cqw;border-radius:99px;background:rgba(128,128,128,.14)}
        .mc-body i:first-child{width:68%;background:rgba(128,128,128,.24)}
        .mc-body i:last-child{width:82%}
        @media(prefers-reduced-motion:reduce){.rm-mc *{transition:none!important}}
      `}</style>
      <div className="mc-win" data-c={compact}>
        <div className="mc-head">
          <strong>RASTER</strong>
          <button
            type="button"
            className="mc-btn"
            onClick={() => setCompact((v) => !v)}
          >
            {compact
              ? lang === "zh"
                ? "展开顶栏"
                : "Expand"
              : lang === "zh"
                ? "模拟滚动"
                : "Compress"}
          </button>
        </div>
        <div className="mc-body" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}
