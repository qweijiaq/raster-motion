"use client";
import React, { useState } from "react";
const MODES = ["原文", "翻译", "润色"];
export function PenpalInlinePolishDemo({ sceneId="studio", lang="zh", duration=300, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; pad?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [m, setM] = useState(2);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  return (<div className="rm-pip" data-craft="penpal-inline-polish" data-still={reducedMotion} data-dark={sceneId==="dark"||undefined} lang={lang} style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{".rm-pip{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-pip,.rm-pip[data-dark='true']){background:#111112;color:#F4F4F5}.pip-card{width:62cqw;padding:4.2cqw;border-radius:1.6cqw;background:#fff;color:#18181B;box-shadow:0 10px 24px -14px rgba(0,0,0,.18);display:grid;gap:1.8cqw}.pip-card small{font:600 1.6cqw ui-monospace,monospace;color:#71717A}.pip-card p{font-size:2.9cqw;line-height:1.5;font-weight:560}.pip-card del{color:#71717A;margin-right:1cqw}.pip-card em{font-style:normal;color:#E0311F;font-weight:700}.pip-tr{font-size:2cqw;color:#52525B;transition:opacity var(--ms) ease}.pip-tabs{display:flex;gap:1.8cqw}.pip-tabs button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1cqw 2.8cqw;border-radius:99px;font-size:2cqw;font-weight:600;cursor:pointer}.pip-tabs button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}"}</style>
    <div className="pip-card">
      <small>AIRMAIL · LONDON → ZÜRICH</small>
      <p>The morning train was {m===2 ? (<><del>very good</del><em>spot on time</em></>) : "very good"} today.</p>
      <div className="pip-tr" style={{ opacity: m===1 ? 1 : 0.35 }}>{m===1 ? "今天早班列车非常准点。" : m===2 ? "更地道的表达：spot on time" : "切换标签查看行间翻译与润色"}</div>
    </div>
    <div className="pip-tabs">{MODES.map((t,i)=>(<button key={t} type="button" aria-pressed={m===i} onClick={()=>setM(i)}>{t}</button>))}</div>
  </div>);
}
