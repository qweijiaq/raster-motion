"use client";
import React, { useState } from "react";

export function IntakeQueueLineDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  stagger = 28,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [on, setOn] = useState(false);
  const [idx, setIdx] = useState(0);
  const zh = lang === "zh";
  const pVal = stagger;
  return (
    <div className="rm-craft151" data-dark={dark} style={{ "--ms": `${ms}ms` } as React.CSSProperties}>
      <style>{`.rm-craft151{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4.6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}.rm-craft151[data-dark="true"],[data-theme="dark"] .rm-craft151{background:#111112;color:#F4F4F5}.rm-craft151 *{box-sizing:border-box}.rm-craft151-card{width:64cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rm-craft151[data-dark="true"] .rm-craft151-card,[data-theme="dark"] .rm-craft151 .rm-craft151-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}.rm-craft151-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.05cqw;font-weight:600;padding:.85cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease,transform 140ms ease}.rm-craft151-btn:active{transform:scale(.94)}.rm-craft151-on{background:#18181B;color:#FFFFFF}.rm-craft151[data-dark="true"] .rm-craft151-on,[data-theme="dark"] .rm-craft151 .rm-craft151-on{background:#E0311F;color:#FFFFFF}.rm-craft151-red{background:#E0311F;color:#FFFFFF}@media(prefers-reduced-motion:reduce){.rm-craft151 *{transition:none!important;animation:none!important}}.rm-craft151-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.8cqw}.rm-craft151-head strong{font-size:2.6cqw;font-weight:640}.rm-craft151-list{display:flex;flex-direction:column;gap:var(--g);transition:gap var(--ms) cubic-bezier(.22,1,.36,1)}.rm-craft151-r{padding:var(--pd) 2.2cqw;border-radius:1.6cqw;background:rgba(128,128,128,.08);font-size:2.2cqw;display:flex;justify-content:space-between;transition:padding var(--ms) cubic-bezier(.22,1,.36,1)}`}</style>
      <div className="rm-craft151-card">
        <div className="rm-craft151-head">
          <strong>{zh ? "待处理队列" : "Intake Queue"}</strong>
          <button type="button" className={`rm-craft151-btn ${on ? "rm-craft151-red" : "rm-craft151-on"}`} onClick={() => setOn(v => !v)}>{on ? (zh ? "宽松排列" : "Relaxed") : (zh ? "紧凑排列" : "Tight")}</button>
        </div>
        <div className="rm-craft151-list" style={{ "--g": on ? "0.7cqw" : "2cqw", "--pd": on ? "1cqw" : "2.1cqw" } as React.CSSProperties}>
          {(zh ? ["新素材 A","新素材 B","新素材 C"] : ["Asset A","Asset B","Asset C"]).map((r, i) => (
            <div key={r} className="rm-craft151-r"><span>{r}</span><span style={{ opacity: .45 }}>0{i + 1}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}
