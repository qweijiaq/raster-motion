"use client";
import React, { useState } from "react";
export function ThemeSunMoonMorphDemo({ lang="zh", duration=420, angle=180, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [dark, setDark] = useState(false);
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  return (<div className="rm-tsm" style={{ "--ms": ms+"ms", background: dark?"#111112":"#F4F4F5", color: dark?"#F4F4F5":"#18181B", transition:"background-color var(--ms) ease" } as React.CSSProperties}>
    <style>{`.rm-tsm{container-type:inline-size;width:100%;aspect-ratio:4/3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif}.tsm-orb{appearance:none;border:0;width:24cqw;height:24cqw;border-radius:50%;background:transparent;cursor:pointer;position:relative;display:grid;place-items:center;transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1)}.tsm-core{width:18cqw;height:18cqw;border-radius:50%;background:${dark?"#F4F4F5":"#E0311F"};transition:background-color var(--ms) ease}.tsm-cut{position:absolute;width:15cqw;height:15cqw;border-radius:50%;background:#111112;top:2cqw;right:2cqw;transform:${dark?"scale(1)":"scale(0)"};transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}`}</style>
    <button type="button" className="tsm-orb" style={{ transform: `rotate(${dark?angle:0}deg)` }} onClick={() => setDark(d=>!d)} aria-label="Toggle theme"><span className="tsm-core" /><span className="tsm-cut" /></button>
    <div style={{ fontSize:"2.1cqw", fontWeight:620, opacity:.75 }}>{dark?(lang==="zh"?"暗色模式 · 点击切回":"Dark mode"):(lang==="zh"?"浅色模式 · 点击切换":"Light mode")}</div>
  </div>);
}