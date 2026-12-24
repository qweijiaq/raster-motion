"use client";
import React, { useState } from "react";
const CHIPS = ["#E0311F","#F97316","#16A34A","#1D4ED8","#18181B"];
export function PantoneFanSpreadDemo({ lang = "zh", sceneId = "studio", duration = 420, angle = 14, speedScale = 1, reducedMotion = false }: { lang?: "en" | "zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [open, setOpen] = useState(true);
  const [pick, setPick] = useState(0);
  void sceneId;
  return (
    <div className="rm-pfs" style={{ "--pfs-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-pfs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-pfs{background:#111112;color:#F4F4F5}
        .pfs-fan{position:relative;width:54cqw;height:40cqw;display:flex;justify-content:center;align-items:flex-end}
        .pfs-card{appearance:none;border:0;padding:1.8cqw;position:absolute;bottom:2cqw;width:14cqw;height:32cqw;border-radius:1.4cqw;background:#fff;box-shadow:0 1.4cqw 2.8cqw rgba(0,0,0,.14);transform-origin:50% 92%;cursor:pointer;display:flex;flex-direction:column;transition:transform var(--pfs-ms) cubic-bezier(.34,1.35,.64,1)}
        .pfs-swatch{flex:1;border-radius:.8cqw}
        .pfs-code{font-size:1.7cqw;font-weight:700;color:#18181B;margin-top:1.2cqw;text-align:left}
        .pfs-btn{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.9cqw 2.4cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .pfs-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-pfs *{transition:none!important}}
      `}</style>
      <div className="pfs-fan">
        {CHIPS.map((c, i) => {
          const deg = open ? (i - 2) * angle : (i - 2) * 1.8;
          const lift = pick === i ? -2.2 : 0;
          return (
            <button key={c} type="button" className="pfs-card" style={{ zIndex: pick === i ? 6 : i + 1, transform: `rotate(${deg}deg) translateY(${lift}cqw)` }} onClick={() => setPick(i)}>
              <span className="pfs-swatch" style={{ background: c }} />
              <span className="pfs-code">{c}</span>
            </button>
          );
        })}
      </div>
      <button type="button" className="pfs-btn" onClick={() => setOpen(o => !o)}>{open ? (cn ? "合拢色卡扇" : "Close fan") : (cn ? "展开色卡扇" : "Spread fan")}</button>
    </div>
  );
}