"use client";
import React, { useState } from "react";

export function DuplicateCardForkDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  travel = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [on, setOn] = useState(true);
  const [idx, setIdx] = useState(0);
  const zh = lang === "zh";
  const pVal = travel;
  return (
    <div className="rm-craft135" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft135{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft135[data-dark="true"],[data-theme="dark"] .rm-craft135{background:#111112;color:#F4F4F5}.rm-craft135 *{box-sizing:border-box}.rm-craft135-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft135[data-dark="true"] .rm-craft135-card,[data-theme="dark"] .rm-craft135 .rm-craft135-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft135-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft135-btn:active{transform:scale(.94)}.rm-craft135-on{background:#18181B;color:#FFFFFF}.rm-craft135[data-dark="true"] .rm-craft135-on,[data-theme="dark"] .rm-craft135 .rm-craft135-on{background:#E0311F;color:#FFFFFF}.rm-craft135-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft135 *{transition:none!important;animation:none!important}}.rm-craft135-row{display:flex;gap:var(--g);align-items:center;justify-content:center;transition:gap var(--ms) cubic-bezier(.22,1,.36,1)}.rm-craft135-p{width:17cqw;height:22cqw;border-radius:2.4cqw;padding:2.2cqw;display:flex;flex-direction:column;justify-content:space-between;border:1px solid rgba(0,0,0,.07);box-shadow:0 1.8cqw 3.8cqw -1.2cqw rgba(0,0,0,.18);transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.rm-craft135-p strong{font-size:2.4cqw;font-weight:700}.rm-craft135-p span{font-size:1.75cqw;opacity:.68}`}</style>
      <div className="rm-craft135-row" style={{ "--g": on ? "2.4cqw" : "0.6cqw" } as React.CSSProperties}>
        {[["#18181B","#FFFFFF","原稿","Source"],["#E0311F","#FFFFFF","分支","Fork"],["#FFFFFF","#18181B","备份","Backup"]].map(([bg,ink,tz,te],i)=>(
          <div key={i} className="rm-craft135-p" style={{ background: bg, color: ink, transform: on ? `rotate(${(i-1)*8}deg) translateY(${i===1?-1.6:0}cqw)` : `translateX(${(1-i)*3}cqw) scale(${i===1?1.04:.94})` }}>
            <strong>0{i+1}</strong><span>{zh?tz:te}</span>
          </div>
        ))}
      </div>
      <button type="button" className={`rm-craft135-btn ${on ? "rm-craft135-red" : "rm-craft135-on"}`} onClick={() => setOn(v => !v)}>{on ? (zh ? "收合叠放" : "Stack") : (zh ? "生成副本" : "Duplicate")}</button>
    </div>
  );
}
