"use client";
import React, { useState } from "react";

export function RestoreLockSealDemo({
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
  const [idx, setIdx] = useState(0);
  const zh = lang === "zh";
  const pVal = speed;
  return (
    <div className="rm-craft210" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft210{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft210[data-dark="true"],[data-theme="dark"] .rm-craft210{background:#111112;color:#F4F4F5}.rm-craft210 *{box-sizing:border-box}.rm-craft210-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft210[data-dark="true"] .rm-craft210-card,[data-theme="dark"] .rm-craft210 .rm-craft210-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft210-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft210-btn:active{transform:scale(.94)}.rm-craft210-on{background:#18181B;color:#FFFFFF}.rm-craft210[data-dark="true"] .rm-craft210-on,[data-theme="dark"] .rm-craft210 .rm-craft210-on{background:#E0311F;color:#FFFFFF}.rm-craft210-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft210 *{transition:none!important;animation:none!important}}.rm-craft210-top{display:flex;justify-content:space-between;align-items:center;gap:2cqw}.rm-craft210-top strong{font-size:2.8cqw;font-weight:650}.rm-craft210-top span{display:block;font-size:2cqw;opacity:.5;margin-top:.4cqw}.rm-craft210-toast{padding:1.4cqw 3cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font-size:2.1cqw;font-weight:580;display:flex;align-items:center;gap:1.4cqw;box-shadow:0 1.4cqw 3cqw -0.8cqw rgba(0,0,0,.28);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft210[data-dark="true"] .rm-craft210-toast,[data-theme="dark"] .rm-craft210 .rm-craft210-toast{background:#F4F4F5;color:#111112}.rm-craft210-toast[data-s="false"]{opacity:0;transform:translateY(10px) scale(.94);pointer-events:none}.rm-craft210-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F}`}</style>
      <div className="rm-craft210-card">
        <div className="rm-craft210-top">
          <div>
            <strong>{zh ? "锁定快照" : "Locked Snapshot"}</strong>
            <span>{on ? (zh ? "已解锁可恢复" : "Unlocked to restore") : (zh ? "处于只读保护中" : "Read-only lock")}</span>
          </div>
          <button type="button" className={`rm-craft210-btn ${on ? "rm-craft210-red" : "rm-craft210-on"}`} onClick={() => setOn(v => !v)}>{on ? (zh ? "重新锁定" : "Lock") : (zh ? "解除锁定" : "Unlock")}</button>
        </div>
      </div>
      <div className="rm-craft210-toast" data-s={on} aria-live="polite"><i className="rm-craft210-dot" aria-hidden /><span>{zh ? "快照已允许回滚" : "Snapshot unlocked"}</span></div>
    </div>
  );
}
