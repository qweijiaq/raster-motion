"use client";
import React, { useState } from "react";
export function CardPeekFanDemo({ lang="zh", duration=380, spread=18, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; spread?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [open, setOpen] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-cpf" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-cpf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-cpf{background:#111112;color:#F4F4F5}.cpf-s{position:relative;width:62cqw;height:34cqw;display:grid;place-items:center;cursor:pointer}.cpf-c{position:absolute;width:24cqw;height:32cqw;border-radius:2.2cqw;box-shadow:0 1.8cqw 3.4cqw rgba(0,0,0,.14);padding:2.6cqw;color:#fff;font-size:2.4cqw;font-weight:700;transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1)}`}</style>
    <div className="cpf-s" onClick={() => setOpen(o=>!o)}>
      {[["#18181B","01"],["#E0311F","02"],["#1D4ED8","03"]].map(([c,n],i) => <div key={n} className="cpf-c" style={{ background:c, transform: open ? `translateX(${(i-1)*spread}cqw) rotate(${(i-1)*8}deg)` : `translateX(${(i-1)*3}cqw) rotate(${(i-1)*2}deg)` }}>{n}</div>)}
    </div>
    <div style={{ fontSize:"2cqw", color:"#8E8E93" }}>{open?(lang==="zh"?"点击合拢卡组":"Click to stack"):(lang==="zh"?"点击展开微扇":"Click to fan")}</div>
  </div>);
}