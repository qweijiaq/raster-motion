"use client";
import React, { useState } from "react";
const BOOKS = ["01 白夜行", "02 嫌疑人", "03 解忧店", "04 秘密"];
export function DenghuoLampPullDemo({ sceneId="studio", lang="zh", duration=420, lift=10, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; lift?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [lit, setLit] = useState(true);
  const [pick, setPick] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));
  return (<div className="rm-dlp" data-craft="denghuo-lamp-pull" data-still={reducedMotion} data-dark={sceneId==="dark"||undefined} lang={lang} style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{".rm-dlp{container-type:inline-size;position:relative;width:100%;aspect-ratio:4/3;background:#111113;color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:6cqw;overflow:hidden;user-select:none;font-family:-apple-system,sans-serif}.dlp-cone{position:absolute;top:0;left:50%;transform:translateX(-50%);width:74cqw;height:56cqw;background:radial-gradient(ellipse at 50% 0%,rgba(244,210,140,.42),transparent 72%);pointer-events:none;transition:opacity var(--ms) ease}.dlp-cord{position:absolute;top:0;left:50%;transform:translateX(-50%);appearance:none;border:0;background:transparent;display:flex;flex-direction:column;align-items:center;cursor:pointer;z-index:3}.dlp-cord i{width:2px;height:14cqw;background:rgba(255,255,255,.45);transition:height 180ms ease}.dlp-cord b{width:4.4cqw;height:4.4cqw;border-radius:50%;background:#E0311F;box-shadow:0 0 18px rgba(224,49,31,.65)}.dlp-shelf{position:relative;z-index:2;display:flex;gap:2.2cqw;align-items:flex-end;border-bottom:2px solid rgba(255,255,255,.22);padding:0 3cqw}.dlp-book{appearance:none;border:0;width:10.5cqw;height:26cqw;border-radius:.8cqw .8cqw 0 0;background:#27272A;color:#F4F4F5;font-size:1.8cqw;font-weight:600;writing-mode:vertical-rl;display:grid;place-items:center;cursor:pointer;transition:transform var(--ms) cubic-bezier(.22,1,.36,1),background-color var(--ms)}.dlp-book[aria-pressed='true']{background:#E0311F;color:#fff}"}</style>
    <div className="dlp-cone" style={{ opacity: lit ? 1 : 0 }} />
    <button type="button" className="dlp-cord" onClick={()=>setLit(v=>!v)} aria-label="Toggle lamp"><i style={{ height: lit ? "15cqw" : "12cqw" }} /><b style={{ background: lit ? "#F4C95D" : "#52525B" }} /></button>
    <div className="dlp-shelf">{BOOKS.map((b,i)=>(<button key={b} type="button" className="dlp-book" aria-pressed={i===pick} style={{ transform: i===pick ? `translateY(-${lift*0.4}cqw) rotate(-2deg)` : "none" }} onClick={()=>setPick(i)}>{b}</button>))}</div>
  </div>);
}
