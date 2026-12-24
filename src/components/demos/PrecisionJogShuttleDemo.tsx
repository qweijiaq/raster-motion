"use client";
import React, { useState } from "react";
export function PrecisionJogShuttleDemo({ lang="zh", duration=260, angle=24, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [f, setF] = useState(24);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-pjs" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-pjs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-pjs{background:#111112;color:#F4F4F5}.pjs-dial{width:30cqw;height:30cqw;border-radius:50%;background:linear-gradient(145deg,#27272A,#09090B);position:relative;box-shadow:0 2cqw 4cqw rgba(0,0,0,.28);transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.pjs-dimple{position:absolute;top:4cqw;left:50%;width:5cqw;height:5cqw;margin-left:-2.5cqw;border-radius:50%;background:#E0311F}.pjs-row{display:flex;align-items:center;gap:2cqw}.pjs-btn{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2cqw;font-weight:640;padding:.8cqw 2.2cqw;border-radius:99px;cursor:pointer}[data-theme="dark"] .pjs-btn{background:#F4F4F5;color:#18181B}`}</style>
    <div className="pjs-dial" style={{ transform: `rotate(${f * angle}deg)` }}><span className="pjs-dimple" /></div>
    <div className="pjs-row"><button type="button" className="pjs-btn" onClick={() => setF(v=>v-1)}>−1</button><b style={{ fontSize:"3cqw" }}>F {String(f).padStart(3,"0")}</b><button type="button" className="pjs-btn" onClick={() => setF(v=>v+1)}>+1</button></div>
    <div style={{ fontSize:"1.9cqw", color:"#8E8E93" }}>{lang==="zh"?"逐帧飞梭定位":"Frame-accurate jog"}</div>
  </div>);
}