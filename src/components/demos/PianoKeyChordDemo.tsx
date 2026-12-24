"use client";
import React, { useState } from "react";
export function PianoKeyChordDemo({ lang="zh", duration=220, lift=10, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; lift?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [down, setDown] = useState<number[]>([0,2,4]);
  const ms = reducedMotion ? 0 : Math.max(70, Math.round(duration / speedScale));
  const toggle = (i: number) => setDown(p => p.includes(i) ? p.filter(x=>x!==i) : [...p, i]);
  return (<div className="rm-pkc" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-pkc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-pkc{background:#111112;color:#F4F4F5}.pkc-bed{display:flex;gap:.8cqw;background:#18181B;padding:1.6cqw;border-radius:1.8cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.2)}.pkc-k{appearance:none;border:0;width:8.2cqw;height:28cqw;background:#fff;color:#18181B;border-radius:0 0 1.2cqw 1.2cqw;display:flex;align-items:flex-end;justify-content:center;padding-bottom:2cqw;font-size:1.9cqw;font-weight:700;cursor:pointer;transition:transform var(--ms) ease,background-color 140ms ease}.pkc-k.on{background:#E0311F;color:#fff}.pkc-btn{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer}[data-theme="dark"] .pkc-btn{background:#F4F4F5;color:#18181B}`}</style>
    <div className="pkc-bed">{["C","D","E","F","G","A"].map((n,i) => <button key={n} type="button" className={`pkc-k ${down.includes(i)?"on":""}`} style={{ transform: down.includes(i) ? `translateY(${lift*0.18}cqw)` : "none" }} onClick={() => toggle(i)}>{n}</button>)}</div>
    <button type="button" className="pkc-btn" onClick={() => setDown(down.length === 3 && down[0]===0 ? [1,3,5] : [0,2,4])}>{lang==="zh"?"切换和弦 C / Dm":"Swap chord"}</button>
  </div>);
}