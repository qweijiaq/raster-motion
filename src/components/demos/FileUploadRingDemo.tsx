"use client";
import React, { useState } from "react";
export function FileUploadRingDemo({ lang="zh", duration=520, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; speed?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [pct, setPct] = useState(72);
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  return (<div className="rm-fur" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-fur{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-fur{background:#111112;color:#F4F4F5}.fur-b{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer}[data-theme="dark"] .fur-b{background:#F4F4F5;color:#18181B}`}</style>
    <div style={{ position:"relative", width:"30cqw", height:"30cqw", display:"grid", placeItems:"center" }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(128,128,128,.2)" strokeWidth="8" /><circle cx="50" cy="50" r="42" fill="none" stroke={pct===100?"#16A34A":"#E0311F"} strokeWidth="8" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-pct/100} transform="rotate(-90 50 50)" style={{ transition:"stroke-dashoffset var(--ms) cubic-bezier(.22,1,.36,1),stroke 200ms ease" }} /></svg>
      <b style={{ position:"absolute", fontSize:"5.6cqw" }}>{pct===100?"✓":pct+"%"}</b>
    </div>
    <button type="button" className="fur-b" onClick={() => setPct(p => p>=100?18:Math.min(100,p+28))}>{pct===100?(lang==="zh"?"重新上传":"Restart"):(lang==="zh"?"推进上传进度":"Advance upload")}</button>
  </div>);
}