"use client";
import React, { useState } from "react";
const IDEAS = [{ t: "离线 EPUB 书架", s: 91 }, { t: "本地剪贴板去重", s: 78 }, { t: "通用壁纸合集", s: 54 }];
const CUTS = [50, 75, 88];
export function IdeaRadarFunnelDemo({ sceneId="studio", lang="zh", duration=300, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; bar?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [cut, setCut] = useState(75);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  return (<div className="rm-irf" data-craft="idea-radar-funnel" data-still={reducedMotion} data-dark={sceneId==="dark"||undefined} lang={lang} style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{".rm-irf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-irf,.rm-irf[data-dark='true']){background:#111112;color:#F4F4F5}.irf-list{width:60cqw;display:grid;gap:1.8cqw}.irf-item{display:flex;justify-content:space-between;align-items:center;padding:2.2cqw 3cqw;border-radius:1.2cqw;background:#fff;color:#18181B;font-size:2.2cqw;font-weight:600;transition:opacity var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}.irf-item b{font:700 2.4cqw ui-monospace,monospace}.irf-row{display:flex;gap:1.8cqw}.irf-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.9cqw 2.4cqw;border-radius:99px;font:600 1.9cqw ui-monospace,monospace;cursor:pointer}.irf-row button[aria-pressed='true']{background:#E0311F;color:#fff;border-color:#E0311F}"}</style>
    <div className="irf-list">{IDEAS.map(x=>{ const pass=x.s>=cut; return (<div key={x.t} className="irf-item" style={{ opacity:pass?1:.24, transform:pass?"scale(1)":"scale(.96)" }}><span>{x.t}</span><b style={{color:pass?"#E0311F":"#71717A"}}>{x.s}</b></div>); })}</div>
    <div className="irf-row">{CUTS.map(c=>(<button key={c} type="button" aria-pressed={cut===c} onClick={()=>setCut(c)}>≥ {c} 分</button>))}</div>
  </div>);
}
