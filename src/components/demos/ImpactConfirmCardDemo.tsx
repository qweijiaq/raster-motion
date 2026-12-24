"use client";
import React, { useState } from "react";

export function ImpactConfirmCardDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  shake = 8,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  shake?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [on, setOn] = useState(false);
  const [idx, setIdx] = useState(0);
  const zh = lang === "zh";
  const pVal = shake;
  return (
    <div className="rm-craft148" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft148{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft148[data-dark="true"],[data-theme="dark"] .rm-craft148{background:#111112;color:#F4F4F5}.rm-craft148 *{box-sizing:border-box}.rm-craft148-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft148[data-dark="true"] .rm-craft148-card,[data-theme="dark"] .rm-craft148 .rm-craft148-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft148-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft148-btn:active{transform:scale(.94)}.rm-craft148-on{background:#18181B;color:#FFFFFF}.rm-craft148[data-dark="true"] .rm-craft148-on,[data-theme="dark"] .rm-craft148 .rm-craft148-on{background:#E0311F;color:#FFFFFF}.rm-craft148-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft148 *{transition:none!important;animation:none!important}}.rm-craft148-top{display:flex;justify-content:space-between;align-items:center;gap:2cqw}.rm-craft148-top strong{font-size:2.8cqw;font-weight:650}.rm-craft148-top span{display:block;font-size:2cqw;opacity:.5;margin-top:.4cqw}.rm-craft148-toast{padding:1.4cqw 3cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font-size:2.1cqw;font-weight:580;display:flex;align-items:center;gap:1.4cqw;box-shadow:0 1.4cqw 3cqw -0.8cqw rgba(0,0,0,.28);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft148[data-dark="true"] .rm-craft148-toast,[data-theme="dark"] .rm-craft148 .rm-craft148-toast{background:#F4F4F5;color:#111112}.rm-craft148-toast[data-s="false"]{opacity:0;transform:translateY(10px) scale(.94);pointer-events:none}.rm-craft148-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F}`}</style>
      <div className="rm-craft148-card">
        <div className="rm-craft148-top">
          <div>
            <strong>{zh ? "批量变更" : "Bulk Change"}</strong>
            <span>{on ? (zh ? "已完成安全确认" : "Impact confirmed") : (zh ? "将影响 6 个关联组件" : "Affects 6 components")}</span>
          </div>
          <button type="button" className={`rm-craft148-btn ${on ? "rm-craft148-red" : "rm-craft148-on"}`} onClick={() => setOn(v => !v)}>{on ? (zh ? "撤销操作" : "Undo") : (zh ? "确认影响" : "Confirm")}</button>
        </div>
      </div>
      <div className="rm-craft148-toast" data-s={on} aria-live="polite"><i className="rm-craft148-dot" aria-hidden /><span>{zh ? "6 项组件已同步更新" : "6 components updated"}</span></div>
    </div>
  );
}
