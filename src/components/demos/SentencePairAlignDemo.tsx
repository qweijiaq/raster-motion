"use client";
import React, { useState } from "react";

export function SentencePairAlignDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
  lift = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [on, setOn] = useState(false);
  const [idx, setIdx] = useState(0);
  const zh = lang === "zh";
  const pVal = lift;
  return (
    <div className="rm-craft215" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft215{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft215[data-dark="true"],[data-theme="dark"] .rm-craft215{background:#111112;color:#F4F4F5}.rm-craft215 *{box-sizing:border-box}.rm-craft215-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft215[data-dark="true"] .rm-craft215-card,[data-theme="dark"] .rm-craft215 .rm-craft215-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft215-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft215-btn:active{transform:scale(.94)}.rm-craft215-on{background:#18181B;color:#FFFFFF}.rm-craft215[data-dark="true"] .rm-craft215-on,[data-theme="dark"] .rm-craft215 .rm-craft215-on{background:#E0311F;color:#FFFFFF}.rm-craft215-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft215 *{transition:none!important;animation:none!important}}.rm-craft215-p{margin:0;font-size:2.6cqw;line-height:1.68;font-weight:500}.rm-craft215-mark{padding:.1cqw .6cqw;border-radius:.7cqw;background-image:linear-gradient(rgba(224,49,31,.16),rgba(224,49,31,.16));background-repeat:no-repeat;transition:background-size var(--ms) cubic-bezier(.22,1,.36,1),color 200ms ease}.rm-craft215-mark[data-a="true"]{background-size:100% 100%;color:#E0311F}.rm-craft215-mark[data-a="false"]{background-size:0% 100%}.rm-craft215-row{display:flex;gap:1cqw;margin-top:2.4cqw}`}</style>
      <div className="rm-craft215-card">
        <p className="rm-craft215-p">
          {(zh ? ["秩序美学","Order & Calm","克制即力量"] : ["Order & Calm","Less is More","Swiss Rhythm"]).map((part, i) => (
            <React.Fragment key={i}><span className="rm-craft215-mark" data-a={idx === i}>{part}</span>{i < 2 ? " · " : ""}</React.Fragment>
          ))}
        </p>
        <div className="rm-craft215-row">
          {[0, 1, 2].map(i => (
            <button key={i} type="button" className={`rm-craft215-btn ${idx === i ? "rm-craft215-red" : ""}`} onClick={() => setIdx(i)}>{zh ? `命中 ${i+1}` : `Match ${i+1}`}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
