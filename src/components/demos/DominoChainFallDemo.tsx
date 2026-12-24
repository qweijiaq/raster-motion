"use client";
import React, { useState } from "react";
export function DominoChainFallDemo({ lang="zh", duration=320, stagger=65, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; stagger?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [fall, setFall] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-dcf" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-dcf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-dcf{background:#111112;color:#F4F4F5}.dcf-row{display:flex;gap:4.2cqw;align-items:flex-end;height:24cqw;border-bottom:.8cqw solid #18181B;padding:0 4cqw}[data-theme="dark"] .dcf-row{border-bottom-color:#52525B}.dcf-d{width:4.4cqw;height:20cqw;border-radius:.8cqw;background:#18181B;transform-origin:100% 100%;transition:transform var(--ms) cubic-bezier(.34,1.25,.64,1)}[data-theme="dark"] .dcf-d{background:#F4F4F5}.dcf-b{appearance:none;border:0;background:#E0311F;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.9cqw 2.6cqw;border-radius:99px;cursor:pointer}`}</style>
    <div className="dcf-row">{[0,1,2,3,4,5].map(i => <span key={i} className="dcf-d" style={{ background: i===0?"#E0311F":undefined, transform: fall ? `rotate(${i===5?78:66}deg)` : "rotate(0deg)", transitionDelay: `${(fall?i:5-i)*stagger}ms` }} />)}</div>
    <button type="button" className="dcf-b" onClick={() => setFall(v=>!v)}>{fall?(lang==="zh"?"扶起全部骨牌":"Stand up"):(lang==="zh"?"推倒第一块":"Topple chain")}</button>
  </div>);
}