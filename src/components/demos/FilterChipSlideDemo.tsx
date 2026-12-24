"use client";
import React, { useState } from "react";

export function FilterChipSlideDemo({
  lang = "zh",
  sceneId = "light",
  duration = 300,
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
  const [on, setOn] = useState(false);
  const [idx, setIdx] = useState(1);
  const zh = lang === "zh";
  const pVal = travel;
  return (
    <div className="rm-craft140" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft140{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft140[data-dark="true"],[data-theme="dark"] .rm-craft140{background:#111112;color:#F4F4F5}.rm-craft140 *{box-sizing:border-box}.rm-craft140-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft140[data-dark="true"] .rm-craft140-card,[data-theme="dark"] .rm-craft140 .rm-craft140-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft140-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft140-btn:active{transform:scale(.94)}.rm-craft140-on{background:#18181B;color:#FFFFFF}.rm-craft140[data-dark="true"] .rm-craft140-on,[data-theme="dark"] .rm-craft140 .rm-craft140-on{background:#E0311F;color:#FFFFFF}.rm-craft140-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft140 *{transition:none!important;animation:none!important}}.rm-craft140-seg{position:relative;display:flex;padding:.6cqw;border-radius:99px;background:rgba(128,128,128,.12)}.rm-craft140-seg button{flex:1;white-space:nowrap;text-align:center;appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-size:2.05cqw;font-weight:580;padding:.8cqw 2.4cqw;border-radius:99px;cursor:pointer;position:relative;z-index:1;transition:color 180ms ease}.rm-craft140-seg button[aria-pressed="true"]{color:#FFFFFF}.rm-craft140-pill{position:absolute;top:.6cqw;bottom:.6cqw;left:.6cqw;width:calc((100% - 1.2cqw) / 3);border-radius:99px;background:#E0311F;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.rm-craft140-val{text-align:center;margin-top:2.4cqw}.rm-craft140-val strong{display:block;font-size:4.4cqw;font-weight:680;letter-spacing:-.025em}.rm-craft140-val span{display:block;font-size:2cqw;opacity:.52;margin-top:.5cqw}`}</style>
      <div className="rm-craft140-card">
        <div className="rm-craft140-seg">
          <span className="rm-craft140-pill" style={{ transform: `translateX(${idx * 100}%)` }} aria-hidden />
          {(zh ? ["全部","组件","模式"] : ["All","UI","Pattern"]).map((t, i) => (
            <button key={t} type="button" aria-pressed={idx === i} onClick={() => setIdx(i)}>{t}</button>
          ))}
        </div>
        <div className="rm-craft140-val" aria-live="polite">
          <strong>{(zh ? ["24 项","14 项","10 项"] : ["24 items","14 items","10 items"])[idx]}</strong>
          <span>{zh ? "筛选胶囊平滑滑行" : "Sliding filter pill"}</span>
        </div>
      </div>
    </div>
  );
}
