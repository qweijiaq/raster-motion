"use client";
import React, { useState } from "react";
const STEPS = ["草案","评审","定稿","发布"];
export function TimelineMilestoneRailDemo({ lang="zh", duration=340, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; travel?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [step, setStep] = useState(2);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-tmr" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-tmr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-tmr{background:#111112;color:#F4F4F5}.tmr-rail{position:relative;width:72cqw;height:.8cqw;background:rgba(128,128,128,.22);border-radius:99px}.tmr-fill{height:100%;background:#E0311F;border-radius:99px;transition:width var(--ms) cubic-bezier(.22,1,.36,1)}.tmr-dots{position:absolute;inset:0;display:flex;justify-content:space-between;align-items:center}.tmr-dot{appearance:none;border:.6cqw solid #F4F4F5;width:4.4cqw;height:4.4cqw;border-radius:50%;background:#A1A1AA;cursor:pointer;transition:transform var(--ms) cubic-bezier(.34,1.5,.64,1),background-color 200ms ease}[data-theme="dark"] .tmr-dot{border-color:#111112}.tmr-dot.on{background:#E0311F;transform:scale(1.25)}.tmr-lbls{display:flex;justify-content:space-between;width:72cqw;font-size:2.1cqw;font-weight:620}`}</style>
    <div className="tmr-rail"><div className="tmr-fill" style={{ width:`${(step/3)*100}%` }} /><div className="tmr-dots">{STEPS.map((s,i) => <button key={s} type="button" className={`tmr-dot ${i<=step?"on":""}`} onClick={() => setStep(i)} aria-label={s} />)}</div></div>
    <div className="tmr-lbls">{STEPS.map((s,i) => <span key={s} style={{ color: i===step?"#E0311F":"#8E8E93" }}>{lang==="zh"?s:["Draft","Review","Final","Ship"][i]}</span>)}</div>
  </div>);
}