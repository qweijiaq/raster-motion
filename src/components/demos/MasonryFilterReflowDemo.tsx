"use client";
import React, { useState } from "react";
const TILES = [{g:"A",c:"#E0311F"},{g:"B",c:"#18181B"},{g:"A",c:"#E0311F"},{g:"B",c:"#1D4ED8"},{g:"A",c:"#16A34A"},{g:"B",c:"#18181B"}];
export function MasonryFilterReflowDemo({ lang="zh", duration=300, gap=2, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; gap?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [f, setF] = useState("ALL");
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-mfr" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-mfr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-mfr{background:#111112;color:#F4F4F5}.mfr-g{display:grid;grid-template-columns:repeat(3,1fr);gap:${gap*0.9}cqw;width:54cqw}.mfr-t{height:12cqw;border-radius:1.8cqw;transition:opacity var(--ms) ease,transform var(--ms) cubic-bezier(.34,1.35,.64,1)}.mfr-row{display:flex;gap:1.2cqw}.mfr-b{appearance:none;border:0;background:rgba(128,128,128,.14);color:inherit;font:inherit;font-size:2cqw;font-weight:620;padding:.8cqw 2.2cqw;border-radius:99px;cursor:pointer}.mfr-b.on{background:#18181B;color:#fff}[data-theme="dark"] .mfr-b.on{background:#F4F4F5;color:#18181B}`}</style>
    <div className="mfr-g">{TILES.map((t,i) => { const on = f==="ALL" || f===t.g; return <div key={i} className="mfr-t" style={{ background:t.c, opacity:on?1:0.14, transform:on?"scale(1)":"scale(.86)" }} />; })}</div>
    <div className="mfr-row">{["ALL","A","B"].map(k => <button key={k} type="button" className={`mfr-b ${f===k?"on":""}`} onClick={() => setF(k)}>{k==="ALL"?(lang==="zh"?"全部":"All"):k}</button>)}</div>
  </div>);
}