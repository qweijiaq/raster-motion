"use client";
import React, { useState } from "react";
const SEGS = [{ n:"UI", p:42, c:"#E0311F" },{ n:"UX", p:33, c:"#18181B" },{ n:"LAB", p:25, c:"#1D4ED8" }];
export function DonutSegmentFocusDemo({ lang="zh", duration=320, lift=6, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; lift?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [act, setAct] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  let acc = 0;
  return (<div className="rm-dsf" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-dsf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;align-items:center;justify-content:center;gap:5cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-dsf{background:#111112;color:#F4F4F5}.dsf-col{display:flex;flex-direction:column;gap:1.4cqw}.dsf-b{appearance:none;border:0;background:#fff;color:#18181B;font:inherit;font-size:2.1cqw;font-weight:640;padding:.9cqw 2.4cqw;border-radius:99px;cursor:pointer;display:flex;gap:1.4cqw;box-shadow:0 .8cqw 1.8cqw rgba(0,0,0,.07)}.dsf-b.on{background:#18181B;color:#fff}`}</style>
    <div style={{ position:"relative", width:"34cqw", height:"34cqw", display:"grid", placeItems:"center" }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%">{SEGS.map((s,i) => { const len = s.p/100; const off = -acc; acc += len; return <circle key={s.n} cx="50" cy="50" r="34" fill="none" stroke={s.c} strokeWidth={act===i?12+lift*0.5:10} pathLength="1" strokeDasharray={`${len-0.02} 1`} strokeDashoffset={off} transform="rotate(-90 50 50)" style={{ transition:"stroke-width var(--ms) cubic-bezier(.34,1.4,.64,1)" }} />; })}</svg>
      <b style={{ position:"absolute", fontSize:"5.4cqw" }}>{SEGS[act].p}%</b>
    </div>
    <div className="dsf-col">{SEGS.map((s,i) => <button key={s.n} type="button" className={`dsf-b ${act===i?"on":""}`} onClick={() => setAct(i)}><span>{s.n}</span><span>{s.p}%</span></button>)}</div>
    {void lang}
  </div>);
}