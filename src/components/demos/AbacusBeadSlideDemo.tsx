"use client";
import React, { useState } from "react";
export function AbacusBeadSlideDemo({ lang="zh", duration=260, travel=14, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; travel?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [right, setRight] = useState([false,false,true,true,true]);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-abs" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-abs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-abs{background:#111112;color:#F4F4F5}.abs-rod{position:relative;width:68cqw;height:2.2cqw;background:#A1A1AA;border-radius:99px;display:flex;align-items:center;justify-content:center;gap:1.4cqw}.abs-b{appearance:none;border:0;width:8.6cqw;height:8.6cqw;border-radius:50%;background:#18181B;cursor:pointer;box-shadow:0 1cqw 2cqw rgba(0,0,0,.22);transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1)}[data-theme="dark"] .abs-b{background:#F4F4F5}.abs-b.on{background:#E0311F}`}</style>
    <div className="abs-rod">{right.map((r,i) => <button key={i} type="button" className={`abs-b ${r?"on":""}`} style={{ transform: r?`translateX(${travel*0.5}cqw)`:`translateX(${-travel*0.5}cqw)` }} onClick={() => setRight(p=>p.map((x,j)=>j===i?!x:x))} aria-label={`Bead ${i+1}`} />)}</div>
    <div style={{ fontSize:"2.6cqw", fontWeight:700 }}>{lang==="zh"?"计数 ":"COUNT "}{right.filter(Boolean).length} / 5</div>
  </div>);
}