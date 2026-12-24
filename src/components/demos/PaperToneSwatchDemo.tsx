"use client";
import React, { useState } from "react";

export function PaperToneSwatchDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [on, setOn] = useState(false);
  const [idx, setIdx] = useState(1);
  const zh = lang === "zh";
  const pVal = speed;
  return (
    <div className="rm-craft177" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft177{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft177[data-dark="true"],[data-theme="dark"] .rm-craft177{background:#111112;color:#F4F4F5}.rm-craft177 *{box-sizing:border-box}.rm-craft177-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft177[data-dark="true"] .rm-craft177-card,[data-theme="dark"] .rm-craft177 .rm-craft177-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft177-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft177-btn:active{transform:scale(.94)}.rm-craft177-on{background:#18181B;color:#FFFFFF}.rm-craft177[data-dark="true"] .rm-craft177-on,[data-theme="dark"] .rm-craft177 .rm-craft177-on{background:#E0311F;color:#FFFFFF}.rm-craft177-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft177 *{transition:none!important;animation:none!important}}.rm-craft177-frame{width:58cqw;aspect-ratio:var(--ar);border-radius:3cqw;background:#18181B;color:#FFFFFF;padding:3.8cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.24);transition:aspect-ratio var(--ms) cubic-bezier(.22,1,.36,1),width var(--ms) cubic-bezier(.22,1,.36,1),background-color var(--ms) ease}.rm-craft177-frame strong{font-size:3.6cqw;font-weight:700;letter-spacing:-.025em}.rm-craft177-dot{width:7.2cqw;height:7.2cqw;border-radius:50%;background:#E0311F}.rm-craft177-row{display:flex;gap:1cqw}`}</style>
      <div className="rm-craft177-frame" style={{ "--ar": ["1 / 1", "4 / 3", "16 / 9"][idx], width: ["34cqw", "48cqw", "60cqw"][idx], background: ["#FFFFFF","#F4EFE6","#18181B"][idx], color: ["#18181B","#18181B","#FFFFFF"][idx] } as React.CSSProperties}>
        <i className="rm-craft177-dot" style={{ background: idx === 1 ? "#FFFFFF" : "#E0311F" }} aria-hidden />
        <strong>{(zh ? ["棉白","暖米","碳黑"] : ["Cotton","Warm","Ink"])[idx]}</strong>
      </div>
      <div className="rm-craft177-row">
        {(zh ? ["棉白","暖米","碳黑"] : ["Cotton","Warm","Ink"]).map((t, i) => (
          <button key={t} type="button" className={`rm-craft177-btn ${idx === i ? "rm-craft177-on" : ""}`} onClick={() => setIdx(i)}>{t}</button>
        ))}
      </div>
    </div>
  );
}
