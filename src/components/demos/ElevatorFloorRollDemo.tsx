"use client";
import React, { useState } from "react";
const FLOORS = ["B1","01","02","03","04","05"];
export function ElevatorFloorRollDemo({ lang="zh", duration=360, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; lift?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [f, setF] = useState(2);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-efr" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-efr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;align-items:center;justify-content:center;gap:5cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-efr{background:#111112;color:#F4F4F5}.efr-win{width:24cqw;height:18cqw;border-radius:3cqw;background:#09090B;overflow:hidden;box-shadow:0 2cqw 4cqw rgba(0,0,0,.22)}.efr-tr{transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.efr-num{height:18cqw;display:grid;place-items:center;color:#E0311F;font-size:9cqw;font-weight:760}.efr-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.4cqw}.efr-b{appearance:none;border:0;width:9cqw;height:9cqw;border-radius:50%;background:#fff;color:#18181B;font:inherit;font-size:2.2cqw;font-weight:700;cursor:pointer;box-shadow:0 .8cqw 1.8cqw rgba(0,0,0,.09)}.efr-b.on{background:#18181B;color:#fff}`}</style>
    <div className="efr-win"><div className="efr-tr" style={{ transform:`translateY(${-f*18}cqw)` }}>{FLOORS.map(fl => <div key={fl} className="efr-num">{fl}</div>)}</div></div>
    <div className="efr-grid">{FLOORS.map((fl,i) => <button key={fl} type="button" className={`efr-b ${f===i?"on":""}`} onClick={() => setF(i)}>{fl}</button>)}</div>
    {void lang}
  </div>);
}