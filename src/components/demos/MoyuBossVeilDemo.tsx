"use client";
import React, { useState } from "react";
export function MoyuBossVeilDemo({ sceneId="studio", lang="zh", duration=280, blur=8, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; blur?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [hidden, setHidden] = useState(false);
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  return (<div className="rm-mbv" data-craft="moyu-boss-veil" data-still={reducedMotion} data-dark={sceneId==="dark"||undefined} lang={lang} style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{".rm-mbv{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-mbv,.rm-mbv[data-dark='true']){background:#111112;color:#F4F4F5}.mbv-win{position:relative;width:58cqw;padding:4cqw;border-radius:1.6cqw;background:#fff;color:#18181B;overflow:hidden;box-shadow:0 10px 24px -14px rgba(0,0,0,.2)}.mbv-lines{display:grid;gap:1.4cqw;font-size:2.1cqw;transition:filter var(--ms) ease,opacity var(--ms) ease}.mbv-lines .is-now{color:#E0311F;font-weight:700}.mbv-veil{position:absolute;inset:0;display:grid;place-items:center;font:600 2cqw ui-monospace,monospace;background:rgba(244,244,245,.82);transition:opacity var(--ms) ease;pointer-events:none}.mbv-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 3.2cqw;border-radius:99px;font-size:2cqw;font-weight:620;cursor:pointer}.mbv-btn[aria-pressed='true']{background:#E0311F}"}</style>
    <div className="mbv-win">
      <div className="mbv-lines" style={{ filter: hidden ? `blur(${blur}px)` : "none", opacity: hidden ? 0.25 : 1 }}>
        <span>清晨的第一班车还没进站</span>
        <span className="is-now">→ 报纸已经摊开在长椅上（当前行）</span>
        <span>窗外的光恰好落在目录页</span>
      </div>
      <div className="mbv-veil" style={{ opacity: hidden ? 1 : 0 }}>STATUS · IDLE</div>
    </div>
    <button type="button" className="mbv-btn" aria-pressed={hidden} onClick={()=>setHidden(v=>!v)}>{hidden?"恢复原阅读行":"老板键隐身 (B)"}</button>
  </div>);
}
