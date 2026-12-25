"use client";
import React, { useState } from "react";
const STEPS = ["命题：为什么好动效几乎看不见？", "摘要：克制位移、锚定参照、支持中途打断。", "小节：01 空间连续 · 02 速度继承 · 03 无障碍降级", "脚注：[1] WWDC Fluid Interfaces · [2] Raster Motion"];
export function LongformOutlineUnfoldDemo({ sceneId="studio", lang="zh", duration=360, stagger=50, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; stagger?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [stage, setStage] = useState(2);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  return (<div className="rm-lou" data-craft="longform-outline-unfold" data-still={reducedMotion} data-dark={sceneId==="dark"||undefined} lang={lang} style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{".rm-lou{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-lou,.rm-lou[data-dark='true']){background:#111112;color:#F4F4F5}.lou-list{width:64cqw;display:grid;gap:1.8cqw;border-left:2px solid #E0311F;padding-left:3cqw}.lou-row{background:#fff;color:#18181B;padding:2cqw 2.6cqw;border-radius:1cqw;font-size:2cqw;font-weight:580;transition:opacity var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}.lou-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 3.2cqw;border-radius:99px;font-size:2cqw;font-weight:620;cursor:pointer}"}</style>
    <div className="lou-list">{STEPS.map((s,i)=>(<div key={s} className="lou-row" style={{ opacity: i<=stage?1:.18, transform: i<=stage?"translateX(0)":"translateX(-2cqw)", transitionDelay: `${i*stagger}ms` }}>{s}</div>))}</div>
    <button type="button" className="lou-btn" onClick={()=>setStage(s=>s>=3?0:s+1)}>{stage>=3?"折叠回命题":"展开下一层 →"}</button>
  </div>);
}
