"use client";
import React, { useState } from "react";
export function MicroJoystickPadDemo({ lang="zh", duration=280, radius=16, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; radius?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [vec, setVec] = useState([0,0]);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const nudge = (x: number, y: number) => { setVec([x,y]); window.setTimeout(() => setVec([0,0]), 460); };
  return (<div className="rm-mjp" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-mjp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-mjp{background:#111112;color:#F4F4F5}.mjp-well{width:34cqw;height:34cqw;border-radius:50%;background:#E4E4E7;display:grid;place-items:center;box-shadow:inset 0 1cqw 2.4cqw rgba(0,0,0,.16)}[data-theme="dark"] .mjp-well{background:#27272A}.mjp-knob{width:16cqw;height:16cqw;border-radius:50%;background:#18181B;box-shadow:0 1.4cqw 2.6cqw rgba(0,0,0,.3);transition:transform var(--ms) cubic-bezier(.34,1.5,.64,1);display:grid;place-items:center}.mjp-knob::after{content:"";width:4cqw;height:4cqw;border-radius:50%;background:#E0311F}.mjp-row{display:flex;gap:1.2cqw}.mjp-b{appearance:none;border:0;background:rgba(128,128,128,.14);color:inherit;font:inherit;font-size:2cqw;font-weight:700;padding:.7cqw 1.6cqw;border-radius:99px;cursor:pointer}`}</style>
    <div className="mjp-well"><div className="mjp-knob" style={{ transform: `translate(${vec[0]*radius*0.45}cqw,${vec[1]*radius*0.45}cqw)` }} /></div>
    <div className="mjp-row">{[["←",-1,0],["↑",0,-1],["↓",0,1],["→",1,0]].map(([l,x,y]) => <button key={l as string} type="button" className="mjp-b" onClick={() => nudge(x as number, y as number)}>{l}</button>)}</div>
    <div style={{ fontSize:"1.9cqw", color:"#8E8E93" }}>{lang==="zh"?"轻推弹性归中":"Spring-return stick"}</div>
  </div>);
}