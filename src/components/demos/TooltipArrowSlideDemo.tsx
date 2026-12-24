"use client";
import React, { useState } from "react";
export function TooltipArrowSlideDemo({ lang="zh", duration=280, travel=20, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; travel?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [i, setI] = useState(1);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const L = ["复制","收藏","分享"];
  return (<div className="rm-tas" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-tas{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-tas{background:#111112;color:#F4F4F5}.tas-tip{background:#18181B;color:#fff;font-size:2.1cqw;font-weight:620;padding:1cqw 2.4cqw;border-radius:1.2cqw;transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1);box-shadow:0 1.2cqw 2.4cqw rgba(0,0,0,.18)}.tas-row{display:flex;gap:3cqw}.tas-b{appearance:none;border:0;width:15cqw;height:9cqw;border-radius:1.8cqw;background:#fff;color:#18181B;font:inherit;font-size:2.1cqw;font-weight:620;cursor:pointer;box-shadow:0 1cqw 2cqw rgba(0,0,0,.08)}`}</style>
    <div className="tas-tip" style={{ transform: `translateX(${(i-1)*(travel*0.9)}cqw)` }}>{lang==="zh"?L[i]:["Copy","Save","Share"][i]}</div>
    <div className="tas-row">{L.map((l,idx) => <button key={l} type="button" className="tas-b" onClick={() => setI(idx)}>{lang==="zh"?l:["Copy","Save","Share"][idx]}</button>)}</div>
  </div>);
}