"use client";
import React, { useState } from "react";
export function DraftingCompassArcDemo({ lang = "zh", sceneId = "studio", duration = 620, angle = 240, speedScale = 1, reducedMotion = false }: { lang?: "en" | "zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [drawn, setDrawn] = useState(true);
  void sceneId;
  void angle;
  return (
    <div className="rm-dca" style={{ "--dca-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-dca{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-dca{background:#111112;color:#F4F4F5}
        .dca-sheet{width:54cqw;height:42cqw;background:#fff;border-radius:2cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);display:grid;place-items:center;padding:2cqw}
        [data-theme="dark"] .dca-sheet{background:#1E1E20}
        .dca-btn{appearance:none;border:0;background:#E0311F;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.9cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-dca *{transition:none!important}}
      `}</style>
      <div className="dca-sheet">
        <svg viewBox="0 0 120 100" width="100%" height="100%">
          <circle cx="60" cy="50" r="34" fill="none" stroke="rgba(128,128,128,.2)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="60" cy="50" r="34" fill="none" stroke="#E0311F" strokeWidth="3.2" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={drawn ? 0 : 1} transform="rotate(-90 60 50)" style={{ transition: `stroke-dashoffset var(--dca-ms) cubic-bezier(.22,1,.36,1)` }} />
          <g style={{ transformOrigin: "60px 50px", transform: `rotate(${drawn ? 360 : 0}deg)`, transition: `transform var(--dca-ms) cubic-bezier(.22,1,.36,1)` }}>
            <line x1="60" y1="50" x2="60" y2="16" stroke="currentColor" strokeWidth="2" />
            <circle cx="60" cy="16" r="3.4" fill="#E0311F" />
          </g>
          <circle cx="60" cy="50" r="3" fill="currentColor" />
        </svg>
      </div>
      <button type="button" className="dca-btn" onClick={() => setDrawn(d => !d)}>{drawn ? (cn ? "收起圆规轨迹" : "Reset arc") : (cn ? "圆规绘圆 360°" : "Draw circle")}</button>
    </div>
  );
}