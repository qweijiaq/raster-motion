"use client";
import React, { useState } from "react";

export function ReplyInsertGlideDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  rise = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  rise?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const [posted, setPosted] = useState(false);
  return (
    <div
      className="rm-rig"
      data-craft="reply-insert-glide"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--rig-ms": `${ms}ms`, "--rig-r": `${rise}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-rig{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-rig[data-dark="true"],[data-theme="dark"] .rm-rig{background:#111112;color:#F4F4F5}
        .rm-rig *{box-sizing:border-box}
        .rig-card{width:64cqw;background:#FFFFFF;border-radius:3.6cqw;padding:3.8cqw 4.2cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:1.8cqw}
        .rm-rig[data-dark="true"] .rig-card,[data-theme="dark"] .rm-rig .rig-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .rig-post{font-size:2.92cqw;line-height:1.5;opacity:.75;padding-bottom:1.6cqw;border-bottom:1px solid rgba(128,128,128,.12)}
        .rig-slot{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--rig-ms) var(--settle),opacity var(--rig-ms) ease;opacity:0}
        .rig-card[data-posted="true"] .rig-slot{grid-template-rows:1fr;opacity:1}
        .rig-inner{overflow:hidden}
        .rig-new{padding:1.4cqw 2cqw;border-radius:2cqw;background:rgba(224,49,31,.08);font-size:2.8cqw;display:flex;align-items:center;gap:1.4cqw;transform:translateY(var(--rig-r));transition:transform var(--rig-ms) var(--settle)}
        .rig-card[data-posted="true"] .rig-new{transform:none}
        .rig-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F;flex:none}
        .rig-btn{appearance:none;border:0;align-self:flex-start;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.68cqw;font-weight:600;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        .rm-rig[data-dark="true"] .rig-btn,[data-theme="dark"] .rm-rig .rig-btn{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-rig *{transition:none!important}}
      `}</style>
      <div className="rig-card" data-posted={posted}>
        <div className="rig-post">
          {lang === "zh"
            ? "这组翻页曲线的节奏非常稳。"
            : "The page-flip easing feels remarkably calm."}
        </div>
        <div className="rig-slot">
          <div className="rig-inner">
            <div className="rig-new">
              <i className="rig-dot" aria-hidden />
              <span>
                {lang === "zh"
                  ? "刚刚 · 已归位新回复"
                  : "Just now · Reply inserted"}
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="rig-btn"
          onClick={() => setPosted((v) => !v)}
        >
          {posted
            ? lang === "zh"
              ? "撤回回复"
              : "Remove"
            : lang === "zh"
              ? "发送回复"
              : "Post Reply"}
        </button>
      </div>
    </div>
  );
}
