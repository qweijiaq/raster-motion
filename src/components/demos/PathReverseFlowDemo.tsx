"use client";
import React, { useState } from "react";

export function PathReverseFlowDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  thickness = 2,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  thickness?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [on, setOn] = useState(true);
  const [idx, setIdx] = useState(0);
  const zh = lang === "zh";
  const pVal = thickness;
  return (
    <div className="rm-craft183" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft183{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft183[data-dark="true"],[data-theme="dark"] .rm-craft183{background:#111112;color:#F4F4F5}.rm-craft183 *{box-sizing:border-box}.rm-craft183-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft183[data-dark="true"] .rm-craft183-card,[data-theme="dark"] .rm-craft183 .rm-craft183-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft183-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft183-btn:active{transform:scale(.94)}.rm-craft183-on{background:#18181B;color:#FFFFFF}.rm-craft183[data-dark="true"] .rm-craft183-on,[data-theme="dark"] .rm-craft183 .rm-craft183-on{background:#E0311F;color:#FFFFFF}.rm-craft183-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft183 *{transition:none!important;animation:none!important}}.rm-craft183-stage{position:relative;width:62cqw;height:24cqw;display:flex;align-items:center;justify-content:center;gap:var(--g)}.rm-craft183-n{position:relative;z-index:2;min-width:16cqw;padding:2.2cqw 3.2cqw;border-radius:99px;background:#FFFFFF;border:1.5px solid rgba(0,0,0,.08);text-align:center;font-size:2.25cqw;font-weight:620;box-shadow:0 1.4cqw 3cqw -1cqw rgba(0,0,0,.12);transition:all var(--ms) cubic-bezier(.22,1,.36,1)}.rm-craft183[data-dark="true"] .rm-craft183-n,[data-theme="dark"] .rm-craft183 .rm-craft183-n{background:#1E1E20;border-color:rgba(255,255,255,.1)}.rm-craft183-n[data-a="true"]{border-color:#E0311F;color:#E0311F;transform:scale(1.06)}.rm-craft183-wire{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}`}</style>
      <div className="rm-craft183-stage" style={{ "--g": on ? "12cqw" : "20cqw" } as React.CSSProperties}>
        <svg className="rm-craft183-wire" viewBox="0 0 300 120" aria-hidden>
          <path d="M 75 60 C 125 22, 175 98, 225 60" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="2" />
          <path d="M 75 60 C 125 22, 175 98, 225 60" fill="none" stroke="#E0311F" strokeWidth="2.4" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={on ? 0 : 1} style={{ transition: `stroke-dashoffset ${ms}ms cubic-bezier(.22,1,.36,1)` }} />
        </svg>
        <div className="rm-craft183-n" data-a={on}>{zh ? "起点" : "Start"}</div>
        <div className="rm-craft183-n" data-a={on}>{zh ? "终点" : "End"}</div>
      </div>
      <button type="button" className={`rm-craft183-btn ${on ? "rm-craft183-red" : "rm-craft183-on"}`} onClick={() => setOn(v => !v)}>{on ? (zh ? "反向回溯" : "Reverse") : (zh ? "正向导览" : "Forward")}</button>
    </div>
  );
}
