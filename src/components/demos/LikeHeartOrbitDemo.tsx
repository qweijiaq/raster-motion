"use client";
import React, { useState } from "react";
export function LikeHeartOrbitDemo({ lang="zh", duration=380, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; overshoot?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [on, setOn] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-lho" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-lho{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.4cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-lho{background:#111112;color:#F4F4F5}.lho-wrap{position:relative;width:28cqw;height:28cqw;display:grid;place-items:center}.lho-btn{appearance:none;border:0;width:18cqw;height:18cqw;border-radius:50%;background:#fff;box-shadow:0 1.8cqw 3.4cqw rgba(0,0,0,.12);font-size:8cqw;color:${on?"#E0311F":"#A1A1AA"};cursor:pointer;z-index:2;transition:color 200ms ease,transform var(--ms) cubic-bezier(.34,1.5,.64,1)}.lho-dot{position:absolute;width:2cqw;height:2cqw;border-radius:50%;background:#E0311F;transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}`}</style>
    <div className="lho-wrap">{[0,60,120,180,240,300].map(a => <span key={a} className="lho-dot" style={{ opacity: on?1:0, transform: `rotate(${a}deg) translateY(${on?-12:0}cqw) scale(${on?1:.3})` }} />)}<button type="button" className="lho-btn" style={{ transform: on?"scale(1.08)":"scale(1)" }} onClick={() => setOn(v=>!v)}>♥</button></div>
    <div style={{ fontSize:"2cqw", color:"#8E8E93" }}>{on?(lang==="zh"?"已赞 · 129":"Liked · 129"):(lang==="zh"?"点击点赞":"Like")}</div>
  </div>);
}