"use client";
import React, { useState } from "react";
export function DownloadArrowTrayDemo({ lang="zh", duration=340, travel=16, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; travel?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [done, setDone] = useState(false);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-dat" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-dat{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-dat{background:#111112;color:#F4F4F5}.dat-btn{appearance:none;border:0;width:24cqw;height:24cqw;border-radius:4cqw;background:#fff;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);display:grid;place-items:center;cursor:pointer}.dat-lbl{font-size:2cqw;font-weight:640;color:${done?"#16A34A":"#8E8E93"}}`}</style>
    <button type="button" className="dat-btn" onClick={() => setDone(d=>!d)}>
      <svg viewBox="0 0 80 80" width="66%" height="66%">
        <path d="M16 56 V66 H64 V56" fill="none" stroke={done?"#16A34A":"#18181B"} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <g style={{ transform: done ? `translateY(${travel*0.5}px) scale(.85)` : "none", opacity: done ? 0 : 1, transition:"all var(--ms) cubic-bezier(.34,1.35,.64,1)" }}><line x1="40" y1="14" x2="40" y2="50" stroke="#E0311F" strokeWidth="6" strokeLinecap="round" /><polyline points="26,38 40,52 54,38" fill="none" stroke="#E0311F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
        {done && <path d="M26 36 L36 46 L56 26" fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
    </button>
    <div className="dat-lbl">{done?(lang==="zh"?"已保存至本地 ✓":"Saved ✓"):(lang==="zh"?"点击箭头下载":"Download")}</div>
  </div>);
}