"use client";
import React, { useState } from "react";
export function DipSwitchBankDemo({ lang="zh", duration=240, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; snap?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [bits, setBits] = useState([true,false,true,true]);
  const ms = reducedMotion ? 0 : Math.max(70, Math.round(duration / speedScale));
  const val = bits.reduce((a,b,i) => a + (b ? (1 << (3-i)) : 0), 0);
  return (<div className="rm-dsb" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-dsb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-dsb{background:#111112;color:#F4F4F5}.dsb-box{background:#E0311F;padding:3cqw;border-radius:2cqw;display:flex;gap:2.4cqw;box-shadow:0 2cqw 3.8cqw rgba(224,49,31,.28)}.dsb-col{display:flex;flex-direction:column;align-items:center;gap:1cqw;color:#fff;font-size:1.8cqw;font-weight:700}.dsb-slot{appearance:none;border:0;width:6cqw;height:18cqw;background:#18181B;border-radius:1cqw;padding:.8cqw;display:flex;flex-direction:column;cursor:pointer}.dsb-nub{width:100%;height:7cqw;background:#fff;border-radius:.6cqw;transition:transform var(--ms) cubic-bezier(.34,1.4,.64,1)}`}</style>
    <div className="dsb-box">{bits.map((b,i) => <div key={i} className="dsb-col"><button type="button" className="dsb-slot" onClick={() => setBits(p => p.map((x,j)=>j===i?!x:x))}><span className="dsb-nub" style={{ transform: b ? "translateY(0)" : "translateY(9.4cqw)" }} /></button><span>{i+1}</span></div>)}</div>
    <div style={{ fontSize:"2.4cqw", fontWeight:700 }}>{lang==="zh"?"编码 ":"CODE "}0x{val.toString(16).toUpperCase()} ({val})</div>
  </div>);
}