"use client";
import React, { useState } from "react";
export function PrismBeamSplitDemo({ lang="zh", duration=420, spread=18, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; spread?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [on, setOn] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  return (<div className="rm-pbs" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-pbs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#111112;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;user-select:none;font-family:-apple-system,sans-serif;color:#fff}.pbs-b{appearance:none;border:0;background:#fff;color:#18181B;font:inherit;font-size:2cqw;font-weight:620;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer}`}</style>
    <svg viewBox="0 0 180 90" width="84%">
      <line x1="0" y1="45" x2="78" y2="45" stroke="#FFFFFF" strokeWidth="4" />
      <g style={{ transformOrigin:"102px 45px", opacity:on?1:0.12, transition:"opacity var(--ms) ease" }}>
        {["#E0311F","#F59E0B","#16A34A","#2563EB"].map((c,i) => <line key={c} x1="102" y1="45" x2="180" y2={45 + (i-1.5)*(on?spread:2)} stroke={c} strokeWidth="4" style={{ transition:"y2 var(--ms) cubic-bezier(.22,1,.36,1)" }} />)}
      </g>
      <polygon points="90,14 118,74 62,74" fill="rgba(255,255,255,.14)" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
    <button type="button" className="pbs-b" onClick={() => setOn(v=>!v)}>{on?(lang==="zh"?"合拢白光":"Collapse beam"):(lang==="zh"?"棱镜分光":"Split spectrum")}</button>
  </div>);
}