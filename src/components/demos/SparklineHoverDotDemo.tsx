"use client";
import React, { useState } from "react";
const PTS = [24,52,38,68,46,84,62];
export function SparklineHoverDotDemo({ lang="zh", duration=260, radius=5, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; radius?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [idx, setIdx] = useState(5);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const poly = PTS.map((v,i) => `${12+i*16},${68-v*0.58}`).join(" ");
  return (<div className="rm-shd" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-shd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-shd{background:#111112;color:#F4F4F5}.shd-card{width:66cqw;background:#fff;border-radius:2.4cqw;padding:3cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);color:#18181B}.shd-row{display:flex;gap:1cqw}.shd-b{appearance:none;border:0;background:rgba(128,128,128,.14);color:inherit;font:inherit;font-size:1.9cqw;font-weight:640;padding:.7cqw 1.5cqw;border-radius:99px;cursor:pointer}.shd-b.on{background:#E0311F;color:#fff}`}</style>
    <div className="shd-card"><div style={{ fontSize:"2.6cqw", fontWeight:700 }}>{lang==="zh"?"本周数值 ":"VALUE "}<span style={{ color:"#E0311F" }}>{PTS[idx]}</span></div><svg viewBox="0 0 120 74" width="100%" height="100%"><polyline points={poly} fill="none" stroke="#18181B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><circle cx={12+idx*16} cy={68-PTS[idx]*0.58} r={radius} fill="#E0311F" style={{ transition:"all var(--ms) cubic-bezier(.34,1.4,.64,1)" }} /></svg></div>
    <div className="shd-row">{PTS.map((_,i) => <button key={i} type="button" className={`shd-b ${idx===i?"on":""}`} onClick={() => setIdx(i)}>D{i+1}</button>)}</div>
  </div>);
}