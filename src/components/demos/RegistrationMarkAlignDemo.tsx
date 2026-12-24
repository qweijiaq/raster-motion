"use client";
import React, { useState } from "react";
export function RegistrationMarkAlignDemo({ lang = "zh", sceneId = "studio", duration = 420, spread = 12, speedScale = 1, reducedMotion = false }: { lang?: "en" | "zh"; sceneId?: string; duration?: number; spread?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [aligned, setAligned] = useState(false);
  const off = aligned ? 0 : spread * 0.45;
  void sceneId;
  return (
    <div className="rm-rma" style={{ "--rma-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-rma{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-rma{background:#111112;color:#F4F4F5}
        .rma-stage{width:54cqw;height:40cqw;background:#fff;border-radius:2cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);display:grid;place-items:center;cursor:pointer}
        .rma-btn{appearance:none;border:0;background:${aligned ? "#16A34A" : "#18181B"};color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.95cqw 2.6cqw;border-radius:99px;cursor:pointer;transition:background-color 200ms ease}
        @media(prefers-reduced-motion:reduce){.rm-rma *{transition:none!important}}
      `}</style>
      <div className="rma-stage" onClick={() => setAligned(a => !a)}>
        <svg viewBox="0 0 120 90" width="100%" height="100%">
          <g style={{ transform: `translate(${-off}px,${-off * 0.6}px)`, transition: `transform var(--rma-ms) cubic-bezier(.34,1.35,.64,1)`, mixBlendMode: "multiply" }}>
            <circle cx="60" cy="45" r="20" fill="none" stroke="#06B6D4" strokeWidth="2.4" />
            <line x1="34" y1="45" x2="86" y2="45" stroke="#06B6D4" strokeWidth="2" />
            <line x1="60" y1="19" x2="60" y2="71" stroke="#06B6D4" strokeWidth="2" />
          </g>
          <g style={{ transform: `translate(${off}px,${off * 0.6}px)`, transition: `transform var(--rma-ms) cubic-bezier(.34,1.35,.64,1)`, mixBlendMode: "multiply" }}>
            <circle cx="60" cy="45" r="20" fill="none" stroke="#E0311F" strokeWidth="2.4" />
            <line x1="34" y1="45" x2="86" y2="45" stroke="#E0311F" strokeWidth="2" />
            <line x1="60" y1="19" x2="60" y2="71" stroke="#E0311F" strokeWidth="2" />
          </g>
        </svg>
      </div>
      <button type="button" className="rma-btn" onClick={() => setAligned(a => !a)}>{aligned ? (cn ? "套准完成 ✓" : "Registered ✓") : (cn ? "一键四色套准" : "Align marks")}</button>
    </div>
  );
}