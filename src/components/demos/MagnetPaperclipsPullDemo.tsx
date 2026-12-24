"use client";
import React, { useState } from "react";
export function MagnetPaperclipsPullDemo({ lang="zh", duration=360, pull=18, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; pull?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [on, setOn] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-mpp" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-mpp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-mpp{background:#111112;color:#F4F4F5}.mpp-s{display:flex;align-items:center;gap:3cqw;cursor:pointer}.mpp-mag{width:14cqw;height:20cqw;border-radius:3cqw;background:#E0311F;box-shadow:0 1.6cqw 3cqw rgba(224,49,31,.35);display:grid;place-items:center;color:#fff;font-size:4cqw;font-weight:750}.mpp-clips{display:flex;flex-direction:column;gap:2.4cqw}.mpp-c{width:16cqw;height:2.6cqw;border-radius:99px;border:.6cqw solid #18181B;transition:transform var(--ms) cubic-bezier(.34,1.5,.64,1)}[data-theme="dark"] .mpp-c{border-color:#F4F4F5}`}</style>
    <div className="mpp-s" onClick={() => setOn(v=>!v)}>
      <div className="mpp-mag">N</div>
      <div className="mpp-clips">{[0,1,2].map(i => <span key={i} className="mpp-c" style={{ transform: on?`translateX(${-pull*0.2}cqw) rotate(${(i-1)*5}deg)`:`translateX(${pull*0.6}cqw) rotate(${(i-1)*18}deg)`, transitionDelay:`${i*35}ms` }} />)}</div>
    </div>
    <div style={{ fontSize:"2cqw", color:"#8E8E93", fontWeight:600 }}>{on?(lang==="zh"?"磁力吸附中 · 点击释放":"Attracted · Click to release"):(lang==="zh"?"点击吸回回形针":"Click to attract")}</div>
  </div>);
}