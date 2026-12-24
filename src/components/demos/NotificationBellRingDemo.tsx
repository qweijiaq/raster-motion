"use client";
import React, { useState } from "react";
export function NotificationBellRingDemo({ lang="zh", duration=260, angle=20, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [swing, setSwing] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  function ring() { setSwing(angle); window.setTimeout(()=>setSwing(-angle*0.7),160); window.setTimeout(()=>setSwing(angle*0.4),320); window.setTimeout(()=>setSwing(0),480); }
  return (<div className="rm-nbr" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-nbr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-nbr{background:#111112;color:#F4F4F5}.nbr-btn{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.9cqw 2.6cqw;border-radius:99px;cursor:pointer}[data-theme="dark"] .nbr-btn{background:#F4F4F5;color:#18181B}`}</style>
    <div style={{ width:"26cqw", height:"26cqw", cursor:"pointer", transformOrigin:"50% 10%", transform:`rotate(${swing}deg)`, transition:"transform var(--ms) ease-out" }} onClick={ring}>
      <svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 12 A24 24 0 0 1 74 36 V60 L84 74 H16 L26 60 V36 A24 24 0 0 1 50 12Z" fill="#18181B" /><circle cx="50" cy="82" r="8" fill="#E0311F" /></svg>
    </div>
    <button type="button" className="nbr-btn" onClick={ring}>{lang==="zh"?"触发新通知振铃":"Ring bell"}</button>
  </div>);
}