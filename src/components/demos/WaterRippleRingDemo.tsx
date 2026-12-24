"use client";
import React, { useState } from "react";
export function WaterRippleRingDemo({ lang="zh", duration=560, scale=180, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; scale?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [pulse, setPulse] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  return (<div className="rm-wrr" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-wrr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;user-select:none;font-family:-apple-system,sans-serif;cursor:pointer}[data-theme="dark"] .rm-wrr{background:#111112;color:#F4F4F5}.wrr-s{position:relative;width:44cqw;height:44cqw;display:grid;place-items:center}.wrr-r{position:absolute;width:16cqw;height:16cqw;border-radius:50%;border:.5cqw solid #E0311F;transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.wrr-dot{width:5cqw;height:5cqw;border-radius:50%;background:#E0311F;z-index:2}`}</style>
    <div className="wrr-s" onClick={() => setPulse(v=>!v)}>
      {[0,1,2].map(i => <span key={i} className="wrr-r" style={{ transform: pulse?`scale(${(scale/100)*(0.7+i*0.35)})`:"scale(.4)", opacity: pulse?0.25+(2-i)*0.22:0, transitionDelay:`${i*80}ms` }} />)}
      <span className="wrr-dot" />
    </div>
    <div style={{ fontSize:"2cqw", color:"#8E8E93" }}>{lang==="zh"?"点击触发同心水波":"Tap for ripples"}</div>
  </div>);
}