"use client";
import React, { useState } from "react";

export function TypeResetSpringDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  overshoot = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [on, setOn] = useState(false);
  const [idx, setIdx] = useState(1);
  const zh = lang === "zh";
  const pVal = overshoot;
  return (
    <div className="rm-craft235" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft235{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft235[data-dark="true"],[data-theme="dark"] .rm-craft235{background:#111112;color:#F4F4F5}.rm-craft235 *{box-sizing:border-box}.rm-craft235-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft235[data-dark="true"] .rm-craft235-card,[data-theme="dark"] .rm-craft235 .rm-craft235-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft235-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft235-btn:active{transform:scale(.94)}.rm-craft235-on{background:#18181B;color:#FFFFFF}.rm-craft235[data-dark="true"] .rm-craft235-on,[data-theme="dark"] .rm-craft235 .rm-craft235-on{background:#E0311F;color:#FFFFFF}.rm-craft235-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft235 *{transition:none!important;animation:none!important}}.rm-craft235-top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:2cqw}.rm-craft235-top strong{font-size:4.2cqw;font-weight:680}.rm-craft235-tag{font-size:1.85cqw;font-weight:620;padding:.45cqw 1.4cqw;border-radius:99px;background:rgba(128,128,128,.12)}.rm-craft235-tag[data-r="true"]{background:#E0311F;color:#FFFFFF}.rm-craft235-track{position:relative;height:2.2cqw;border-radius:99px;background:rgba(128,128,128,.14);overflow:hidden;margin-bottom:2.4cqw}.rm-craft235-fill{height:100%;border-radius:99px;background:#18181B;transition:width var(--ms) cubic-bezier(.22,1,.36,1),background-color 200ms ease}.rm-craft235[data-dark="true"] .rm-craft235-fill,[data-theme="dark"] .rm-craft235 .rm-craft235-fill{background:#F4F4F5}.rm-craft235-fill[data-r="true"]{background:#E0311F}.rm-craft235-row{display:flex;gap:1cqw}`}</style>
      <div className="rm-craft235-card">
        <div className="rm-craft235-top">
          <strong aria-live="polite">{[24,50,86][idx]}%</strong>
          <span className="rm-craft235-tag" data-r={idx === 2}>{(zh ? ["偏紧","默认","宽松"] : ["Tight","Default","Wide"])[idx]}</span>
        </div>
        <div className="rm-craft235-track"><div className="rm-craft235-fill" data-r={idx === 2} style={{ width: `${[24,50,86][idx]}%` }} /></div>
        <div className="rm-craft235-row">
          {(zh ? ["偏紧","默认","宽松"] : ["Tight","Default","Wide"]).map((t, i) => (
            <button key={t} type="button" className={`rm-craft235-btn ${idx === i ? "rm-craft235-on" : ""}`} onClick={() => setIdx(i)}>{t}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
