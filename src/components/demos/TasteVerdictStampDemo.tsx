"use client";
import React, { useState } from "react";
const TAGS = ["留白克制", "节奏太碎", "对比柔和"];
export function TasteVerdictStampDemo({ sceneId="studio", lang="zh", duration=320, tilt=10, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; tilt?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [verdict, setVerdict] = useState<"like"|"drop">("like");
  const [tag, setTag] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  return (<div className="rm-tvs" data-craft="taste-verdict-stamp" data-still={reducedMotion} data-dark={sceneId==="dark"||undefined} lang={lang} style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{".rm-tvs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-tvs,.rm-tvs[data-dark='true']){background:#111112;color:#F4F4F5}.tvs-card{position:relative;width:54cqw;padding:4cqw;border-radius:1.6cqw;background:#fff;color:#18181B;box-shadow:0 10px 24px -14px rgba(0,0,0,.2);display:grid;gap:2cqw}.tvs-card small{font:600 1.7cqw ui-monospace,monospace;color:#71717A}.tvs-card strong{font-size:3.2cqw;letter-spacing:-.03em}.tvs-stamp{position:absolute;right:3cqw;top:2.4cqw;padding:.6cqw 1.6cqw;border:2px solid #E0311F;color:#E0311F;border-radius:.8cqw;font:700 1.9cqw ui-monospace,monospace;transition:transform var(--ms) cubic-bezier(.34,1.4,.64,1),border-color var(--ms),color var(--ms)}.tvs-tags,.tvs-acts{display:flex;gap:1.6cqw;flex-wrap:wrap;justify-content:center}.tvs-tags button,.tvs-acts button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.9cqw 2.4cqw;border-radius:99px;font-size:1.9cqw;font-weight:600;cursor:pointer}.tvs-tags button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}.tvs-acts button[aria-pressed='true']{background:#E0311F;color:#fff;border-color:#E0311F}.tvs-log{font:600 1.8cqw ui-monospace,monospace;opacity:.72}"}</style>
    <div className="tvs-card">
      <small>TASTETRAINER · SPECIMEN</small>
      <strong>{lang==="zh"?"瑞士网格海报 04":"Swiss Poster 04"}</strong>
      <span className="tvs-stamp" style={{ transform: `rotate(${verdict==="like"?-tilt:tilt}deg)`, borderColor: verdict==="like"?"#15803D":"#E0311F", color: verdict==="like"?"#15803D":"#E0311F" }}>{verdict==="like"?"KEEP":"DROP"}</span>
    </div>
    <div className="tvs-tags">{TAGS.map((t,i)=>(<button key={t} type="button" aria-pressed={i===tag} onClick={()=>setTag(i)}>{t}</button>))}</div>
    <div className="tvs-acts"><button type="button" aria-pressed={verdict==="like"} onClick={()=>setVerdict("like")}>{lang==="zh"?"喜欢 ✓":"Keep ✓"}</button><button type="button" aria-pressed={verdict==="drop"} onClick={()=>setVerdict("drop")}>{lang==="zh"?"否掉 ×":"Drop ×"}</button></div>
    <div className="tvs-log">taste.md → {verdict==="like"?"+":"−"} {TAGS[tag]}</div>
  </div>);
}
