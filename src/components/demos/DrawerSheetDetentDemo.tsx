"use client";
import React, { useState } from "react";
const H = [20, 48, 76];
export function DrawerSheetDetentDemo({ lang="zh", duration=380, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; pull?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [i, setI] = useState(1);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-dsd" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-dsd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-dsd{background:#111112;color:#F4F4F5}.dsd-phone{width:34cqw;height:52cqw;border-radius:4cqw;background:#E4E4E7;position:relative;overflow:hidden;border:.8cqw solid #18181B}.dsd-sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:3cqw 3cqw 0 0;padding:2cqw;display:flex;flex-direction:column;align-items:center;transition:height var(--ms) cubic-bezier(.34,1.35,.64,1);box-shadow:0 -1cqw 2cqw rgba(0,0,0,.1)}.dsd-bar{width:8cqw;height:.8cqw;border-radius:99px;background:#D4D4D8}.dsd-col{display:flex;flex-direction:column;gap:1.4cqw}.dsd-b{appearance:none;border:1px solid rgba(128,128,128,.2);background:#fff;color:#18181B;font:inherit;font-size:2cqw;font-weight:620;padding:.8cqw 2cqw;border-radius:99px;cursor:pointer}.dsd-b.on{background:#18181B;color:#fff}`}</style>
    <div className="dsd-phone"><div className="dsd-sheet" style={{ height: H[i]+"%" }}><span className="dsd-bar" /></div></div>
    <div className="dsd-col">{["低","中","高"].map((l,idx) => <button key={l} type="button" className={`dsd-b ${i===idx?"on":""}`} onClick={() => setI(idx)}>{lang==="zh"?l+"档":["Low","Mid","Full"][idx]}</button>)}</div>
  </div>);
}