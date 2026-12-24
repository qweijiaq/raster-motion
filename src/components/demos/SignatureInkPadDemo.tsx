"use client";
import React, { useState } from "react";

export function SignatureInkPadDemo({
  lang = "zh",
  sceneId = "ink",
  duration = 920,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ink = sceneId === "vermilion" ? "#E0311F" : "#18181B";
  const ms = reducedMotion ? 0 : Math.max(180, Math.round((duration * 100) / Math.max(50, speed) / speedScale));
  const [signed, setSigned] = useState(true);

  return (
    <div className="rm-sip" style={{ "--sip-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-sip{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-sip{background:#111112;color:#F4F4F5}
        .rm-sip *{box-sizing:border-box}
        .sip-pad{width:68cqw;height:36cqw;background:#FFFFFF;border-radius:2.4cqw;border:1px solid rgba(0,0,0,.07);box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);padding:3.4cqw 4.4cqw;display:flex;flex-direction:column;justify-content:space-between}
        .sip-line{border-bottom:1px solid rgba(128,128,128,.28);height:20cqw;display:flex;align-items:center}
        .sip-path{stroke-dasharray:1;stroke-dashoffset:${signed ? 0 : 1};transition:stroke-dashoffset var(--sip-ms) cubic-bezier(.22,1,.36,1)}
        .sip-foot{display:flex;justify-content:space-between;font-size:1.85cqw;color:#8E8E93;font-weight:600}
        .sip-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:640;padding:1cqw 2.6cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .sip-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-sip *{transition:none!important}}
      `}</style>
      <div className="sip-pad">
        <div className="sip-line">
          <svg viewBox="0 0 220 70" width="100%" height="100%" aria-hidden>
            <path
              className="sip-path"
              pathLength="1"
              d="M16 52 C28 12, 46 12, 44 48 C42 62, 68 20, 82 32 C92 40, 86 52, 104 42 C122 32, 134 14, 142 36 C148 52, 174 34, 206 38"
              fill="none"
              stroke={ink}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="sip-foot"><span>{cn ? "签名确认" : "AUTHORIZED SIGNATURE"}</span><span>2026 · 12 · 25</span></div>
      </div>
      <button type="button" className="sip-btn" onClick={() => setSigned((s) => !s)}>
        {signed ? (cn ? "擦除重签" : "Clear") : cn ? "回放笔迹签名" : "Sign again"}
      </button>
    </div>
  );
}
