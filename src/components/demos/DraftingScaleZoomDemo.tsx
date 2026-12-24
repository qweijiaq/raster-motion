"use client";
import React, { useState } from "react";
const SCALES = ["1:100", "1:50", "1:20"];
export function DraftingScaleZoomDemo({ lang = "zh", sceneId = "studio", duration = 360, zoom = 16, speedScale = 1, reducedMotion = false }: { lang?: "en" | "zh"; sceneId?: string; duration?: number; zoom?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(1);
  const gap = [2.4, 4.4, 7.2][idx];
  void sceneId;
  void zoom;
  return (
    <div className="rm-dsz" style={{ "--dsz-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-dsz{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-dsz{background:#111112;color:#F4F4F5}
        .dsz-box{width:68cqw;height:30cqw;border-radius:2cqw;background:#fff;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);display:flex;align-items:flex-end;justify-content:center;padding:4cqw;overflow:hidden}
        [data-theme="dark"] .dsz-box{background:#1E1E20}
        .dsz-ruler{display:flex;align-items:flex-end;transition:gap var(--dsz-ms) cubic-bezier(.22,1,.36,1)}
        .dsz-tick{width:2px;background:#18181B;border-radius:99px}
        [data-theme="dark"] .dsz-tick{background:#F4F4F5}
        .dsz-row{display:flex;gap:1.4cqw}
        .dsz-btn{appearance:none;border:1px solid rgba(128,128,128,.2);background:#fff;color:#18181B;font:inherit;font-size:2cqw;font-weight:640;padding:.85cqw 2.2cqw;border-radius:99px;cursor:pointer}
        .dsz-btn.is-on{background:#E0311F;color:#fff;border-color:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-dsz *{transition:none!important}}
      `}</style>
      <div className="dsz-box">
        <div className="dsz-ruler" style={{ gap: gap + "cqw" }}>
          {Array.from({ length: 13 }).map((_, i) => <span key={i} className="dsz-tick" style={{ height: i % 4 === 0 ? "12cqw" : i % 2 === 0 ? "8cqw" : "4.5cqw", background: i === 6 ? "#E0311F" : undefined }} />)}
        </div>
      </div>
      <div className="dsz-row">
        {SCALES.map((s, i) => <button key={s} type="button" className={`dsz-btn ${idx === i ? "is-on" : ""}`} onClick={() => setIdx(i)}>{cn ? `比例 ${s}` : s}</button>)}
      </div>
    </div>
  );
}