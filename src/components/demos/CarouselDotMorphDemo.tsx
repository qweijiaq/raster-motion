"use client";
import React, { useState } from "react";
export function CarouselDotMorphDemo({ lang="zh", duration=320, width=16, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; width?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [i, setI] = useState(1);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-cdm" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-cdm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-cdm{background:#111112;color:#F4F4F5}.cdm-card{width:62cqw;height:28cqw;border-radius:2.8cqw;background:${["#18181B","#E0311F","#1D4ED8","#16A34A"][i]};color:#fff;display:grid;place-items:center;font-size:6cqw;font-weight:760;transition:background-color var(--ms) ease;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.15)}.cdm-dots{display:flex;gap:1.8cqw;align-items:center}.cdm-d{appearance:none;border:0;height:3cqw;border-radius:99px;background:rgba(128,128,128,.35);cursor:pointer;transition:width var(--ms) cubic-bezier(.34,1.4,.64,1),background-color 200ms ease}`}</style>
    <div className="cdm-card" onClick={() => setI(v=>(v+1)%4)}>0{i+1}</div>
    <div className="cdm-dots">{[0,1,2,3].map(k => <button key={k} type="button" className="cdm-d" style={{ width: k===i ? width*0.7+"cqw" : "3cqw", background: k===i?"#E0311F":undefined }} onClick={() => setI(k)} aria-label={`Slide ${k+1}`} />)}</div>
    {void lang}
  </div>);
}