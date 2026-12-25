"use client";
import React, { useState } from "react";
export function ReadingShelfEpubShelveDemo({ sceneId="studio", lang="zh", duration=420, drop=24, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; drop?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [placed, setPlaced] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));
  return (<div className="rm-res" data-craft="readingshelf-epub-shelve" data-still={reducedMotion} data-dark={sceneId==="dark"||undefined} lang={lang} style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{".rm-res{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-res,.rm-res[data-dark='true']){background:#111112}.res-shelf{display:flex;gap:2cqw;align-items:flex-end;border-bottom:2px solid #18181B;padding:0 2.4cqw}.res-spine{width:9cqw;height:25cqw;border-radius:.8cqw .8cqw 0 0;background:#18181B;color:#fff;font:600 1.7cqw ui-monospace,monospace;writing-mode:vertical-rl;display:grid;place-items:center}.res-slot{position:relative;width:9cqw;height:25cqw;border:1.5px dashed rgba(224,49,31,.45);border-radius:.8cqw .8cqw 0 0}.res-new{position:absolute;inset:0;border-radius:.8cqw .8cqw 0 0;background:#E0311F;color:#fff;font-size:1.7cqw;font-weight:700;writing-mode:vertical-rl;display:grid;place-items:center;transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.res-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 3.2cqw;border-radius:99px;font-size:2cqw;font-weight:620;cursor:pointer}"}</style>
    <div className="res-shelf">
      <div className="res-spine">01</div><div className="res-spine" style={{height:"22cqw"}}>02</div><div className="res-spine" style={{height:"26cqw"}}>03</div>
      <div className="res-slot"><div className="res-new" style={{ transform: placed?"translateY(0)":`translateY(-${drop*0.35}cqw)`, opacity: placed?1:.35 }}>新书</div></div>
    </div>
    <button type="button" className="res-btn" onClick={()=>setPlaced(v=>!v)}>{placed?"取出待放":"拖入 EPUB 上架"}</button>
  </div>);
}
