"use client";
import React, { useState } from "react";

export function ParallelDraftSwapDemo({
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
  const [on, setOn] = useState(false);
  const [idx, setIdx] = useState(0);
  const zh = lang === "zh";
  const pVal = travel;
  return (
    <div className="rm-craft180" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft180{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft180[data-dark="true"],[data-theme="dark"] .rm-craft180{background:#111112;color:#F4F4F5}.rm-craft180 *{box-sizing:border-box}.rm-craft180-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft180[data-dark="true"] .rm-craft180-card,[data-theme="dark"] .rm-craft180 .rm-craft180-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft180-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft180-btn:active{transform:scale(.94)}.rm-craft180-on{background:#18181B;color:#FFFFFF}.rm-craft180[data-dark="true"] .rm-craft180-on,[data-theme="dark"] .rm-craft180 .rm-craft180-on{background:#E0311F;color:#FFFFFF}.rm-craft180-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft180 *{transition:none!important;animation:none!important}}.rm-craft180-scene{perspective:900px}.rm-craft180-flip{appearance:none;border:0;padding:0;width:54cqw;height:32cqw;position:relative;transform-style:preserve-3d;background:transparent;cursor:pointer;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.rm-craft180-face{position:absolute;inset:0;border-radius:3.2cqw;backface-visibility:hidden;-webkit-backface-visibility:hidden;padding:4cqw;display:flex;flex-direction:column;justify-content:space-between;text-align:left;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.18)}.rm-craft180-front{background:#18181B;color:#FFFFFF}.rm-craft180-back{background:#FFFFFF;color:#18181B;border:1px solid rgba(0,0,0,.07);transform:rotateY(180deg)}.rm-craft180-face small{font-size:1.85cqw;opacity:.55;letter-spacing:.12em}.rm-craft180-face strong{font-size:3.2cqw;font-weight:660;line-height:1.25}`}</style>
      <div className="rm-craft180-scene">
        <button type="button" className="rm-craft180-flip" style={{ transform: on ? "rotateY(180deg)" : "none" }} onClick={() => setOn(v => !v)}>
          <span className="rm-craft180-face rm-craft180-front"><small>{zh ? "版本 A" : "DRAFT A"}</small><strong>{zh ? "简洁直接 · 首屏转化" : "Direct & concise"}</strong></span>
          <span className="rm-craft180-face rm-craft180-back"><small style={{ color: "#E0311F", opacity: 1 }}>{zh ? "版本 B" : "DRAFT B"}</small><strong>{zh ? "叙述舒展 · 品牌调性" : "Calm & editorial"}</strong></span>
        </button>
      </div>
    </div>
  );
}
