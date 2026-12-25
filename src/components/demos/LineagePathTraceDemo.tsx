"use client";
import React, { useState } from "react";
const TARGETS = [{ n: "黄庭坚", rel: "师承", x: 52, y: 24 }, { n: "秦观", rel: "同门", x: 82, y: 42 }, { n: "欧阳修", rel: "举荐", x: 64, y: 60 }];
export function LineagePathTraceDemo({ sceneId="studio", lang="zh", duration=460, glow=7, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; glow?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [idx, setIdx] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));
  const cur = TARGETS[idx];
  return (<div className="rm-lpt" data-craft="lineage-path-trace" data-still={reducedMotion} data-dark={sceneId==="dark"||undefined} lang={lang} style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{".rm-lpt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#111112;color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:4cqw;user-select:none;font-family:-apple-system,sans-serif}.lpt-svg{width:76cqw;height:auto;overflow:visible}.lpt-edge{transition:opacity var(--ms) ease}.lpt-row{display:flex;gap:1.8cqw}.lpt-row button{appearance:none;border:1px solid rgba(255,255,255,.18);background:transparent;color:#F4F4F5;padding:.9cqw 2.4cqw;border-radius:99px;font-size:1.9cqw;font-weight:600;cursor:pointer}.lpt-row button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}"}</style>
    <svg viewBox="0 0 100 72" className="lpt-svg">
      {TARGETS.map((t,i)=>(<line key={t.n} x1="18" y1="42" x2={t.x} y2={t.y} stroke={i===idx?"#E0311F":"rgba(255,255,255,.2)"} strokeWidth={i===idx?"2.2":"1"} className="lpt-edge" />))}
      <circle cx="18" cy="42" r={glow*0.8} fill="#F4F4F5" /><text x="18" y="56" textAnchor="middle" fontSize="5" fill="#F4F4F5">苏轼</text>
      {TARGETS.map((t,i)=>(<g key={t.n} style={{cursor:"pointer"}} onClick={()=>setIdx(i)} opacity={i===idx?1:.42}><circle cx={t.x} cy={t.y} r={i===idx?glow*0.8:4.2} fill={i===idx?"#E0311F":"#71717A"} /><text x={t.x} y={t.y+11} textAnchor="middle" fontSize="4.6" fill="#F4F4F5">{t.n}</text></g>))}
    </svg>
    <div className="lpt-row">{TARGETS.map((t,i)=>(<button key={t.n} type="button" aria-pressed={i===idx} onClick={()=>setIdx(i)}>{t.n} · {t.rel}</button>))}</div>
  </div>);
}
