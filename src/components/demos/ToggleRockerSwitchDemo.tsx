"use client";
import React, { useState } from "react";
export function ToggleRockerSwitchDemo({ lang="zh", duration=300, tilt=12, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; tilt?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [on, setOn] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-trs" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-trs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-trs{background:#111112;color:#F4F4F5}.trs-frame{width:38cqw;height:26cqw;background:#27272A;border-radius:3cqw;padding:2.6cqw;perspective:40cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.22)}.trs-rock{appearance:none;border:0;width:100%;height:100%;border-radius:1.8cqw;background:${on?"#E0311F":"#3F3F46"};color:#fff;font-size:3.8cqw;font-weight:750;letter-spacing:.1em;cursor:pointer;display:flex;justify-content:space-around;align-items:center;transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1),background-color 200ms ease}`}</style>
    <div className="trs-frame"><button type="button" className="trs-rock" style={{ transform: `rotateY(${on ? tilt : -tilt}deg)` }} onClick={() => setOn(v=>!v)}><span>I</span><span>O</span></button></div>
    <div style={{ fontSize:"2.1cqw", color:"#8E8E93", fontWeight:600 }}>{on ? (lang==="zh"?"已接通 · ON":"ON") : (lang==="zh"?"已断开 · OFF":"OFF")}</div>
  </div>);
}