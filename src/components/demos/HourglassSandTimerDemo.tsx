"use client";
import React, { useState } from "react";

export function HourglassSandTimerDemo({
  lang = "zh",
  sceneId = "amber",
  duration = 620,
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
  const sand = sceneId === "vermilion" ? "#E0311F" : "#D97706";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round((duration * 100) / Math.max(50, speed) / speedScale));
  const [rot, setRot] = useState(0);
  const [drained, setDrained] = useState(false);

  function flip() {
    setRot((r) => r + 180);
    setDrained((d) => !d);
  }

  return (
    <div className="rm-hst" style={{ "--hst-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-hst{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-hst{background:#111112;color:#F4F4F5}
        .rm-hst *{box-sizing:border-box}
        .hst-glass{width:28cqw;height:40cqw;transition:transform var(--hst-ms) cubic-bezier(.34,1.35,.64,1);cursor:pointer}
        .hst-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:640;padding:1cqw 2.8cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .hst-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-hst *{transition:none!important}}
      `}</style>
      <div className="hst-glass" style={{ transform: `rotate(${rot}deg)` }} onClick={flip}>
        <svg viewBox="0 0 80 120" width="100%" height="100%" aria-hidden>
          <rect x="10" y="6" width="60" height="8" rx="4" fill="#18181B" />
          <rect x="10" y="106" width="60" height="8" rx="4" fill="#18181B" />
          <path d="M18 14 L62 14 L43 58 L43 62 L62 106 L18 106 L37 62 L37 58 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points={drained ? "36,54 44,54 40,58" : "24,26 56,26 40,57"} fill={sand} />
          <polygon points={drained ? "22,104 58,104 40,68" : "30,104 50,104 40,86"} fill={sand} />
          <line x1="40" y1="60" x2="40" y2="88" stroke={sand} strokeWidth="2" strokeDasharray="3 3" />
        </svg>
      </div>
      <button type="button" className="hst-btn" onClick={flip}>{cn ? "翻转 180° 重新计时" : "Flip hourglass"}</button>
    </div>
  );
}
