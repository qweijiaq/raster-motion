"use client";
import React, { useState } from "react";

export function KanbanCardLiftDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 380,
  tilt = 4,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  tilt?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  const [done, setDone] = useState(false);
  void sceneId;

  return (
    <div className="rm-kcl" style={{ "--kcl-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-kcl{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-kcl{background:#111112;color:#F4F4F5}
        .rm-kcl *{box-sizing:border-box}
        .kcl-board{position:relative;display:flex;gap:3cqw;width:72cqw;height:36cqw}
        .kcl-col{flex:1;background:rgba(128,128,128,.08);border-radius:2.2cqw;padding:2.6cqw;display:flex;flex-direction:column;gap:2cqw}
        .kcl-head{font-size:1.9cqw;font-weight:700;letter-spacing:.08em;color:#8E8E93}
        .kcl-stub{height:10cqw;border-radius:1.4cqw;background:rgba(255,255,255,.55);border:1px solid rgba(0,0,0,.05)}
        [data-theme="dark"] .kcl-stub{background:rgba(255,255,255,.06)}
        .kcl-card{appearance:none;border:1px solid rgba(0,0,0,.07);background:#FFFFFF;color:#18181B;font:inherit;text-align:left;position:absolute;top:7.2cqw;left:2.6cqw;width:29.4cqw;height:14cqw;border-radius:1.8cqw;padding:2.8cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.14);cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;transition:transform var(--kcl-ms) cubic-bezier(.34,1.3,.64,1)}
        [data-theme="dark"] .kcl-card{background:#1E1E20;color:#F4F4F5;border-color:rgba(255,255,255,.1)}
        .kcl-tag{display:inline-block;width:6cqw;height:1cqw;border-radius:99px;background:#E0311F}
        .kcl-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2cqw;font-weight:640;padding:.95cqw 2.6cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .kcl-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-kcl *{transition:none!important}}
      `}</style>
      <div className="kcl-board">
        <div className="kcl-col">
          <div className="kcl-head">{cn ? "进行中" : "IN PROGRESS"}</div>
          <div className="kcl-stub" style={{ marginTop: "15cqw" }} />
        </div>
        <div className="kcl-col">
          <div className="kcl-head">{cn ? "已完成" : "DONE"}</div>
        </div>
        <button
          type="button"
          className="kcl-card"
          style={{ transform: done ? `translateX(37.4cqw) rotate(${tilt}deg)` : `translateX(0) rotate(${-tilt * 0.4}deg)` }}
          onClick={() => setDone((d) => !d)}
        >
          <span className="kcl-tag" style={{ background: done ? "#16A34A" : "#E0311F" }} />
          <b style={{ fontSize: "2.5cqw", fontWeight: 660 }}>{cn ? "网格动效校对" : "Grid motion QA"}</b>
        </button>
      </div>
      <button type="button" className="kcl-btn" onClick={() => setDone((d) => !d)}>
        {done ? (cn ? "退回进行中" : "Move back") : cn ? "流转至已完成 →" : "Move to Done →"}
      </button>
    </div>
  );
}
