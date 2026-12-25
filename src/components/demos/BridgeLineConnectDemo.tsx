"use client";
import React, { useState } from "react";

export function BridgeLineConnectDemo({
  lang = "zh",
  sceneId = "light",
  duration = 440,
  thickness = 2,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  thickness?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));
  const [linked, setLinked] = useState(true);
  return (
    <div
      className="rm-blc"
      data-craft="bridge-line-connect"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--blc-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-blc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-blc[data-dark="true"],[data-theme="dark"] .rm-blc{background:#111112;color:#F4F4F5}
        .rm-blc *{box-sizing:border-box}
        .blc-stage{position:relative;width:62cqw;height:20cqw;display:flex;align-items:center;justify-content:space-between}
        .blc-node{position:relative;z-index:2;padding:2.2cqw 3.8cqw;border-radius:99px;background:#FFFFFF;border:1.5px solid rgba(0,0,0,.08);font-size:2.88cqw;font-weight:620;box-shadow:0 1.4cqw 3cqw -1cqw rgba(0,0,0,.12);transition:border-color var(--blc-ms) ease}
        .rm-blc[data-dark="true"] .blc-node,[data-theme="dark"] .rm-blc .blc-node{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .blc-node[data-l="true"]{border-color:#E0311F}
        .blc-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
        .blc-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.6cqw;border-radius:99px;cursor:pointer}
        .rm-blc[data-dark="true"] .blc-btn,[data-theme="dark"] .rm-blc .blc-btn{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-blc *{transition:none!important}}
      `}</style>
      <div className="blc-stage">
        <svg className="blc-svg" viewBox="0 0 300 100" aria-hidden>
          <path
            d="M 55 50 C 120 10, 180 90, 245 50"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth={thickness}
          />
          <path
            d="M 55 50 C 120 10, 180 90, 245 50"
            fill="none"
            stroke="#E0311F"
            strokeWidth={thickness + 0.5}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={linked ? 0 : 1}
            style={{ transition: `stroke-dashoffset ${ms}ms var(--settle)` }}
          />
        </svg>
        <div className="blc-node" data-l={linked}>
          {lang === "zh" ? "网格" : "Grid"}
        </div>
        <div className="blc-node" data-l={linked}>
          {lang === "zh" ? "动效" : "Motion"}
        </div>
      </div>
      <button
        type="button"
        className="blc-btn"
        onClick={() => setLinked((v) => !v)}
      >
        {linked
          ? lang === "zh"
            ? "断开连线"
            : "Disconnect"
          : lang === "zh"
            ? "建立关联"
            : "Connect"}
      </button>
    </div>
  );
}
