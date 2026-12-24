"use client";
import React, { useState } from "react";
export function SplitCompareBarsDemo({ lang="zh", duration=360, width=62, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; width?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [a, setA] = useState(width);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-scb" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-scb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-scb{background:#111112;color:#F4F4F5}.scb-head{display:flex;justify-content:space-between;width:72cqw;font-size:4cqw;font-weight:750}.scb-bar{display:flex;width:72cqw;height:9cqw;border-radius:99px;overflow:hidden;gap:.6cqw}.scb-a{background:#E0311F;transition:width var(--ms) cubic-bezier(.22,1,.36,1)}.scb-b{background:#18181B;flex:1}[data-theme="dark"] .scb-b{background:#F4F4F5}.scb-row{display:flex;gap:1.4cqw}.scb-btn{appearance:none;border:0;background:rgba(128,128,128,.14);color:inherit;font:inherit;font-size:2cqw;font-weight:620;padding:.8cqw 2cqw;border-radius:99px;cursor:pointer}`}</style>
    <div className="scb-head"><span style={{ color:"#E0311F" }}>{a}%</span><span>{100-a}%</span></div>
    <div className="scb-bar"><div className="scb-a" style={{ width:a+"%" }} /><div className="scb-b" /></div>
    <div className="scb-row">{[28,50,74].map(v => <button key={v} type="button" className="scb-btn" onClick={() => setA(v)}>{v} / {100-v}</button>)}</div>
    {void lang}
  </div>);
}