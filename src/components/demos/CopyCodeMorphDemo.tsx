"use client";
import React, { useState } from "react";
export function CopyCodeMorphDemo({ lang="zh", duration=280, scale=118, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; scale?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [ok, setOk] = useState(false);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-ccm" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-ccm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:grid;place-items:center;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-ccm{background:#111112}.ccm-btn{appearance:none;border:0;background:${ok?"#16A34A":"#18181B"};color:#fff;padding:3cqw 6cqw;border-radius:99px;font-size:3cqw;font-weight:650;cursor:pointer;display:flex;align-items:center;gap:2cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.18);transition:background-color 200ms ease,transform var(--ms) cubic-bezier(.34,1.5,.64,1)}.ccm-btn:active{transform:scale(${(scale/100).toFixed(2)})}`}</style>
    <button type="button" className="ccm-btn" onClick={() => setOk(v=>!v)}><span>{ok?"✓":"⧉"}</span><span>{ok?(lang==="zh"?"已复制":"Copied"):(lang==="zh"?"复制代码":"Copy code")}</span></button>
  </div>);
}