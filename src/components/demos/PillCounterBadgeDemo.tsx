"use client";
import React, { useState } from "react";
export function PillCounterBadgeDemo({ lang="zh", duration=280, lift=14, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; lift?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [n, setN] = useState(3);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-pcb" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-pcb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-pcb{background:#111112;color:#F4F4F5}.pcb-card{position:relative;padding:4cqw 8cqw;background:#fff;border-radius:2.6cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);font-size:3.2cqw;font-weight:660;color:#18181B}.pcb-badge{position:absolute;right:-2.6cqw;top:-2.6cqw;min-width:8.6cqw;height:8.6cqw;border-radius:99px;background:#E0311F;color:#fff;display:grid;place-items:center;font-size:3.6cqw;font-weight:750;padding:0 1.6cqw;box-shadow:0 1cqw 2cqw rgba(224,49,31,.4);transition:transform var(--ms) cubic-bezier(.34,1.5,.64,1)}.pcb-btn{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.9cqw 2.4cqw;border-radius:99px;cursor:pointer}[data-theme="dark"] .pcb-btn{background:#F4F4F5;color:#18181B}`}</style>
    <div className="pcb-card">{lang==="zh"?"收件箱":"Inbox"}<span className="pcb-badge" style={{ transform: `scale(${1 + (n%2)*lift*0.008})` }}>{n}</span></div>
    <button type="button" className="pcb-btn" onClick={() => setN(v=>v+1)}>{lang==="zh"?"+1 新消息":"+1 Message"}</button>
  </div>);
}