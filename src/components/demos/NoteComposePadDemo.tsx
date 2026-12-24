"use client";
import React, { useState } from "react";

export function NoteComposePadDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  rise = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  rise?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [on, setOn] = useState(true);
  const [idx, setIdx] = useState(0);
  const zh = lang === "zh";
  const pVal = rise;
  return (
    <div className="rm-craft166" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft166{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft166[data-dark="true"],[data-theme="dark"] .rm-craft166{background:#111112;color:#F4F4F5}.rm-craft166 *{box-sizing:border-box}.rm-craft166-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft166[data-dark="true"] .rm-craft166-card,[data-theme="dark"] .rm-craft166 .rm-craft166-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft166-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft166-btn:active{transform:scale(.94)}.rm-craft166-on{background:#18181B;color:#FFFFFF}.rm-craft166[data-dark="true"] .rm-craft166-on,[data-theme="dark"] .rm-craft166 .rm-craft166-on{background:#E0311F;color:#FFFFFF}.rm-craft166-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft166 *{transition:none!important;animation:none!important}}.rm-craft166-head{display:flex;justify-content:space-between;align-items:center;gap:2cqw}.rm-craft166-head strong{font-size:2.7cqw;font-weight:650}.rm-craft166-fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--ms) cubic-bezier(.22,1,.36,1)}.rm-craft166-card[data-o="true"] .rm-craft166-fold{grid-template-rows:1fr}.rm-craft166-inner{overflow:hidden}.rm-craft166-rows{padding-top:2.2cqw;display:flex;flex-direction:column;gap:1.2cqw}.rm-craft166-row{padding:1.3cqw 2cqw;border-radius:1.8cqw;background:rgba(128,128,128,.08);font-size:2.1cqw;display:flex;justify-content:space-between;transition:opacity var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}.rm-craft166-card[data-o="false"] .rm-craft166-row{opacity:0;transform:translateY(6px)}`}</style>
      <div className="rm-craft166-card" data-o={on}>
        <div className="rm-craft166-head">
          <strong>{zh ? "随手记录" : "Quick Capture"}</strong>
          <button type="button" className={`rm-craft166-btn ${on ? "rm-craft166-red" : ""}`} onClick={() => setOn(v => !v)}>{on ? (zh ? "收起" : "Close") : (zh ? "展开输入" : "Compose")}</button>
        </div>
        <div className="rm-craft166-fold"><div className="rm-craft166-inner"><div className="rm-craft166-rows">
          {(zh ? ["记录灵感 · 14:20","绑定标签 · #动效"] : ["Idea logged · 14:20","Tag linked · #motion"]).map((r, i) => (
            <div key={r} className="rm-craft166-row" style={{ transitionDelay: on ? `${i * Math.min(40, pVal)}ms` : "0ms" }}><span>{r}</span><span style={{ opacity: .45 }}>0{i + 1}</span></div>
          ))}
        </div></div></div>
      </div>
    </div>
  );
}
