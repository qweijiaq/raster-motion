"use client";
import React, { useState } from "react";
export function ThermostatRingDialDemo({ lang="zh", duration=320, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [temp, setTemp] = useState(22);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const color = temp <= 19 ? "#2563EB" : temp <= 24 ? "#16A34A" : "#E0311F";
  return (<div className="rm-trd" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-trd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.4cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-trd{background:#111112;color:#F4F4F5}.trd-dial{width:38cqw;height:38cqw;border-radius:50%;background:#18181B;display:grid;place-items:center;box-shadow:0 2.2cqw 4.2cqw rgba(0,0,0,.22);border:1.4cqw solid ${color};transition:border-color var(--ms) ease}.trd-num{color:#fff;font-size:10cqw;font-weight:750;letter-spacing:-.05em}.trd-row{display:flex;gap:1.8cqw}.trd-b{appearance:none;border:0;width:8cqw;height:8cqw;border-radius:50%;background:#fff;color:#18181B;font-size:3.6cqw;font-weight:700;cursor:pointer;box-shadow:0 .8cqw 1.8cqw rgba(0,0,0,.1)}`}</style>
    <div className="trd-dial"><div className="trd-num">{temp}°</div></div>
    <div className="trd-row"><button type="button" className="trd-b" onClick={() => setTemp(t=>Math.max(16,t-1))}>−</button><button type="button" className="trd-b" onClick={() => setTemp(t=>Math.min(28,t+1))}>+</button></div>
    <div style={{ fontSize:"1.95cqw", color:"#8E8E93" }}>{lang==="zh"?"冷暖色环随温度平滑渐变":"Ring shifts cool to warm"}</div>
  </div>);
}