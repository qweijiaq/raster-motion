"use client";
import React, { useState } from "react";
const COLS = ["#18181B","#E0311F","#1D4ED8","#16A34A"];
export function AvatarPresenceRingDemo({ lang="zh", duration=320, scale=112, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; scale?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [spread, setSpread] = useState(false);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-apr" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-apr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-apr{background:#111112;color:#F4F4F5}.apr-row{display:flex;cursor:pointer;padding:2cqw}.apr-av{width:14cqw;height:14cqw;border-radius:50%;border:.9cqw solid #F4F4F5;display:grid;place-items:center;color:#fff;font-size:3.8cqw;font-weight:700;transition:margin var(--ms) cubic-bezier(.34,1.35,.64,1),transform var(--ms) ease}[data-theme="dark"] .apr-av{border-color:#111112}`}</style>
    <div className="apr-row" onClick={() => setSpread(v=>!v)}>{["A","B","C","D"].map((l,i) => <div key={l} className="apr-av" style={{ background:COLS[i], marginLeft: i===0?0:(spread?"1.8cqw":"-4.2cqw"), transform: spread ? `scale(${(scale/100).toFixed(2)})` : "none" }}>{l}</div>)}</div>
    <div style={{ fontSize:"2cqw", color:"#8E8E93", fontWeight:600 }}>{spread?(lang==="zh"?"已展开 · 4 人在线":"Expanded · 4 online"):(lang==="zh"?"点击展开叠加头像组":"Click to fan avatars")}</div>
  </div>);
}