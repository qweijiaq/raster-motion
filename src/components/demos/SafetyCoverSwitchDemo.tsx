"use client";
import React, { useState } from "react";
export function SafetyCoverSwitchDemo({ lang="zh", duration=340, angle=68, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [open, setOpen] = useState(false);
  const [armed, setArmed] = useState(false);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-scs" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-scs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-scs{background:#111112;color:#F4F4F5}.scs-box{position:relative;width:28cqw;height:32cqw;background:#27272A;border-radius:2.4cqw;display:grid;place-items:center;perspective:50cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.22)}.scs-sw{appearance:none;border:0;width:12cqw;height:14cqw;border-radius:1.4cqw;background:${armed?"#16A34A":"#52525B"};color:#fff;font-weight:700;font-size:2cqw;cursor:pointer}.scs-lid{position:absolute;inset:1.6cqw;border-radius:1.8cqw;background:rgba(224,49,31,.88);border:2px solid #fff3;transform-origin:50% 0%;transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1);pointer-events:none}.scs-row{display:flex;gap:1.4cqw}.scs-b{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.85cqw 2cqw;border-radius:99px;cursor:pointer}[data-theme="dark"] .scs-b{background:#F4F4F5;color:#18181B}`}</style>
    <div className="scs-box">
      <button type="button" className="scs-sw" disabled={!open} onClick={() => setArmed(a=>!a)}>{armed?"ON":"OFF"}</button>
      <div className="scs-lid" style={{ transform: open ? `rotateX(${angle}deg)` : "rotateX(0deg)" }} />
    </div>
    <div className="scs-row"><button type="button" className="scs-b" onClick={() => { if(open) setArmed(false); setOpen(o=>!o); }}>{open?(lang==="zh"?"合上护盖":"Close guard"):(lang==="zh"?"掀开护盖":"Lift guard")}</button><button type="button" className="scs-b" disabled={!open} onClick={() => setArmed(a=>!a)}>{armed?(lang==="zh"?"关闭":"Disarm"):(lang==="zh"?"触发":"Arm")}</button></div>
  </div>);
}