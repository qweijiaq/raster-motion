"use client";
import React, { useState } from "react";
export function TrafficSignalCycleDemo({ lang="zh", duration=280, blur=18, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; blur?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [i, setI] = useState(2);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const COLS = ["#E0311F","#F59E0B","#16A34A"];
  return (<div className="rm-tsc" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-tsc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-tsc{background:#111112;color:#F4F4F5}.tsc-box{background:#18181B;padding:2.8cqw;border-radius:4cqw;display:flex;flex-direction:column;gap:2.2cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.22)}.tsc-lamp{appearance:none;border:0;width:10cqw;height:10cqw;border-radius:50%;cursor:pointer;transition:background-color var(--ms) ease,box-shadow var(--ms) ease}`}</style>
    <div className="tsc-box">{COLS.map((c,idx) => <button key={c} type="button" className="tsc-lamp" style={{ background: i===idx?c:"#27272A", boxShadow: i===idx?`0 0 ${blur}px ${c}`:"none" }} onClick={() => setI(idx)} aria-label={`Light ${idx}`} />)}</div>
    <div style={{ fontSize:"2cqw", color:"#8E8E93", fontWeight:600 }}>{lang==="zh"?["停止","准备","通行"][i]:["STOP","READY","GO"][i]}</div>
  </div>);
}