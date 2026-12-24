"use client";
import React, { useState } from "react";
export function LouvreBlindsTiltDemo({ lang = "zh", sceneId = "studio", duration = 380, angle = 48, speedScale = 1, reducedMotion = false }: { lang?: "en" | "zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  const [tilt, setTilt] = useState(Math.round(angle * 0.4));
  void sceneId;
  return (
    <div className="rm-lbt" style={{ "--lbt-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-lbt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-lbt{background:#111112;color:#F4F4F5}
        .lbt-win{width:56cqw;height:38cqw;border-radius:2cqw;background:linear-gradient(180deg,#FEF3C7,#FDE68A);padding:3cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.12);border:1cqw solid #FFFFFF;perspective:60cqw}
        .lbt-slat{height:4.2cqw;background:#18181B;border-radius:.6cqw;transition:transform var(--lbt-ms) cubic-bezier(.22,1,.36,1)}
        .lbt-range{width:50cqw;accent-color:#E0311F;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-lbt *{transition:none!important}}
      `}</style>
      <div className="lbt-win">
        {[0,1,2,3,4].map(i => <div key={i} className="lbt-slat" style={{ transform: `rotateX(${tilt}deg)` }} />)}
      </div>
      <input type="range" className="lbt-range" min={0} max={82} value={tilt} onChange={e => setTilt(Number(e.target.value))} aria-label={cn ? "百叶窗倾角" : "Blinds angle"} />
    </div>
  );
}