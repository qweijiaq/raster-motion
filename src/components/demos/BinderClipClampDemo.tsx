"use client";
import React, { useState } from "react";
export function BinderClipClampDemo({ lang="zh", duration=340, angle=30, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [shut, setShut] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  return (<div className="rm-bcc" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{".rm-bcc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme='dark'] .rm-bcc{background:#111112}.bcc-stage{position:relative;width:28cqw;height:28cqw;display:grid;place-items:center;cursor:pointer}.bcc-body{width:20cqw;height:14cqw;background:#18181B;border-radius:1.4cqw;z-index:2;display:grid;place-items:center;color:#fff;font-size:2cqw;font-weight:620}.bcc-arm{position:absolute;top:2cqw;width:12cqw;height:12cqw;border:1.1cqw solid #71717A;border-radius:99px;transform-origin:50% 90%;transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1)}.bcc-btn{appearance:none;border:0;background:#E0311F;color:#fff;padding:1.1cqw 3.2cqw;border-radius:99px;font-size:2.1cqw;font-weight:620;cursor:pointer}"}</style>
    <div className="bcc-stage" onClick={()=>setShut(v=>!v)}>
      <div className="bcc-arm" style={{ transform: shut ? "translateY(8cqw) scaleY(.45)" : `translateY(0) rotate(-${angle}deg)` }} />
      <div className="bcc-arm" style={{ transform: shut ? "translateY(8cqw) scaleY(.45)" : `translateY(0) rotate(${angle}deg)` }} />
      <div className="bcc-body">{shut ? (lang==="zh"?"已锁定":"Locked") : (lang==="zh"?"已松开":"Open")}</div>
    </div>
    <button type="button" className="bcc-btn" onClick={()=>setShut(v=>!v)}>{lang==="zh"?(shut?"松开长尾夹":"夹紧固定"):(shut?"Release":"Clamp")}</button>
  </div>);
}
