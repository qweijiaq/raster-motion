"use client";
import React, { useState } from "react";
export function PendulumCradleBallsDemo({ lang="zh", duration=480, angle=28, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [side, setSide] = useState(-1);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  return (<div className="rm-pcb2" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-pcb2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-pcb2{background:#111112;color:#F4F4F5}.pcb2-bar{width:46cqw;height:1.4cqw;background:#18181B;border-radius:99px;display:flex;justify-content:space-around;padding-top:1.4cqw}.pcb2-arm{width:.4cqw;height:22cqw;background:#71717A;position:relative;transform-origin:50% 0%;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.pcb2-ball{position:absolute;bottom:-4cqw;left:-3.6cqw;width:7.6cqw;height:7.6cqw;border-radius:50%;background:radial-gradient(circle at 30% 30%,#52525B,#09090B)}.pcb2-b{appearance:none;border:0;background:#E0311F;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.9cqw 2.4cqw;border-radius:99px;cursor:pointer;margin-top:18cqw}`}</style>
    <div className="pcb2-bar">{[0,1,2,3,4].map(i => { const rot = i===0 && side===-1 ? angle : i===4 && side===1 ? -angle : 0; return <div key={i} className="pcb2-arm" style={{ transform:`rotate(${rot}deg)` }}><span className="pcb2-ball" style={{ background: i===0||i===4?"#E0311F":undefined }} /></div>; })}</div>
    <button type="button" className="pcb2-b" onClick={() => setSide(s=>-s)}>{lang==="zh"?"撞击传递动量":"Swing ball"}</button>
  </div>);
}