"use client";
import React, { useState } from "react";

export function FootnoteJumpReturnDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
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
    <div className="rm-craft168" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft168{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft168[data-dark="true"],[data-theme="dark"] .rm-craft168{background:#111112;color:#F4F4F5}.rm-craft168 *{box-sizing:border-box}.rm-craft168-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft168[data-dark="true"] .rm-craft168-card,[data-theme="dark"] .rm-craft168 .rm-craft168-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft168-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft168-btn:active{transform:scale(.94)}.rm-craft168-on{background:#18181B;color:#FFFFFF}.rm-craft168[data-dark="true"] .rm-craft168-on,[data-theme="dark"] .rm-craft168 .rm-craft168-on{background:#E0311F;color:#FFFFFF}.rm-craft168-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft168 *{transition:none!important;animation:none!important}}.rm-craft168-scene{perspective:900px}.rm-craft168-flip{appearance:none;border:0;padding:0;width:54cqw;height:32cqw;position:relative;transform-style:preserve-3d;background:transparent;cursor:pointer;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.rm-craft168-face{position:absolute;inset:0;border-radius:3.2cqw;backface-visibility:hidden;-webkit-backface-visibility:hidden;padding:4cqw;display:flex;flex-direction:column;justify-content:space-between;text-align:left;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.18)}.rm-craft168-front{background:#18181B;color:#FFFFFF}.rm-craft168-back{background:#FFFFFF;color:#18181B;border:1px solid rgba(0,0,0,.07);transform:rotateY(180deg)}.rm-craft168-face small{font-size:1.85cqw;opacity:.55;letter-spacing:.12em}.rm-craft168-face strong{font-size:3.2cqw;font-weight:660;line-height:1.25}`}</style>
      <div className="rm-craft168-scene">
        <button type="button" className="rm-craft168-flip" style={{ transform: on ? "rotateY(180deg)" : "none" }} onClick={() => setOn(v => !v)}>
          <span className="rm-craft168-face rm-craft168-front"><small>{zh ? "正文 [1]" : "TEXT [1]"}</small><strong>{zh ? "点击跳转查看来源注释" : "Tap to jump to footnote"}</strong></span>
          <span className="rm-craft168-face rm-craft168-back"><small style={{ color: "#E0311F", opacity: 1 }}>{zh ? "脚注 [1]" : "NOTE [1]"}</small><strong>{zh ? "返回原文阅读位置 ↩" : "Return to reading spot ↩"}</strong></span>
        </button>
      </div>
    </div>
  );
}
