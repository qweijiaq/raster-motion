"use client";
import React, { useState } from "react";
const LVL = [-28, -4, 18, 34];
export function AnalogVuNeedleDemo({ lang="zh", duration=480, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; overshoot?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [i, setI] = useState(2);
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  return (<div className="rm-avu" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-avu{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-avu{background:#111112;color:#F4F4F5}.avu-face{width:62cqw;height:34cqw;background:#FAF6E9;border-radius:2.4cqw;border:1cqw solid #18181B;padding:2cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.16)}.avu-row{display:flex;gap:1.2cqw}.avu-btn{appearance:none;border:1px solid rgba(128,128,128,.2);background:#fff;color:#18181B;font:inherit;font-size:1.95cqw;font-weight:620;padding:.8cqw 1.8cqw;border-radius:99px;cursor:pointer}.avu-btn.on{background:#E0311F;color:#fff;border-color:#E0311F}`}</style>
    <div className="avu-face"><svg viewBox="0 0 140 76" width="100%" height="100%">
      <path d="M18 62 A52 52 0 0 1 98 20" fill="none" stroke="#18181B" strokeWidth="2.5" />
      <path d="M98 20 A52 52 0 0 1 122 62" fill="none" stroke="#E0311F" strokeWidth="3.5" />
      <text x="70" y="48" textAnchor="middle" fontSize="9" fontWeight="700" fill="#18181B">VU</text>
      <g style={{ transformOrigin:"70px 72px", transform:`rotate(${LVL[i]}deg)`, transition:"transform var(--ms) cubic-bezier(.34,1.5,.64,1)" }}><line x1="70" y1="72" x2="70" y2="14" stroke="#E0311F" strokeWidth="2.4" strokeLinecap="round" /></g>
      <circle cx="70" cy="72" r="5" fill="#18181B" />
    </svg></div>
    <div className="avu-row">{["-20","-6","0","+3"].map((l,idx) => <button key={l} type="button" className={`avu-btn ${i===idx?"on":""}`} onClick={() => setI(idx)}>{l} dB</button>)}</div>
    <div style={{ fontSize:"1.9cqw", color:"#8E8E93" }}>{lang==="zh"?"模拟阻尼过冲表针":"Damped VU needle"}</div>
  </div>);
}