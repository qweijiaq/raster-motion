"use client";
import React, { useState } from "react";
export function HeatmapCellWaveDemo({ lang="zh", duration=340, stagger=28, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; stagger?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [on, setOn] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-hcw" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-hcw{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-hcw{background:#111112;color:#F4F4F5}.hcw-g{display:grid;grid-template-columns:repeat(6,1fr);gap:1.4cqw;cursor:pointer}.hcw-c{width:6.4cqw;height:6.4cqw;border-radius:1.2cqw;transition:transform var(--ms) cubic-bezier(.34,1.4,.64,1),background-color var(--ms) ease}.hcw-b{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer}[data-theme="dark"] .hcw-b{background:#F4F4F5;color:#18181B}`}</style>
    <div className="hcw-g" onClick={() => setOn(v=>!v)}>{Array.from({length:24}).map((_,i) => { const r=Math.floor(i/6), c=i%6, lv=(r+c)%4; const cols = on ? ["#FEE2E2","#FCA5A5","#EF4444","#B91C1C"] : ["#E4E4E7","#D4D4D8","#A1A1AA","#71717A"]; return <span key={i} className="hcw-c" style={{ background: cols[lv], transform: on?"scale(1)":"scale(.82)", transitionDelay:`${(r+c)*stagger}ms` }} />; })}</div>
    <button type="button" className="hcw-b" onClick={() => setOn(v=>!v)}>{on?(lang==="zh"?"收起热力波":"Reset wave"):(lang==="zh"?"释放热力波":"Pulse wave")}</button>
  </div>);
}