"use client";
import React, { useState } from "react";
export function PushButtonLatchDemo({ lang="zh", duration=260, lift=12, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; lift?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [latched, setLatched] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-pbl" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-pbl{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-pbl{background:#111112;color:#F4F4F5}.pbl-well{width:28cqw;height:28cqw;border-radius:50%;background:#D4D4D8;display:grid;place-items:center;box-shadow:inset 0 1cqw 2cqw rgba(0,0,0,.22)}.pbl-cap{appearance:none;border:0;width:22cqw;height:22cqw;border-radius:50%;background:${latched?"#E0311F":"#18181B"};color:#fff;font-size:2.4cqw;font-weight:700;cursor:pointer;box-shadow:${latched?"0 .4cqw .8cqw rgba(0,0,0,.25),0 0 2.6cqw rgba(224,49,31,.55)":"0 1.4cqw 2.4cqw rgba(0,0,0,.35)"};transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1),box-shadow var(--ms) ease,background-color 200ms ease}`}</style>
    <div className="pbl-well"><button type="button" className="pbl-cap" style={{ transform: latched ? `translateY(${lift * 0.14}cqw) scale(.94)` : "none" }} onClick={() => setLatched(v=>!v)}>{latched ? "REC" : "ARM"}</button></div>
    <div style={{ fontSize:"2.1cqw", color:"#8E8E93", fontWeight:600 }}>{latched ? (lang==="zh"?"自锁按下 · 常亮":"Latched ON") : (lang==="zh"?"弹起待命":"Standby")}</div>
  </div>);
}