"use client";
import React, { useState } from "react";

export function StreamChatFollowDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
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
    : Math.max(120, Math.round(duration / speedScale));
  const pool =
    lang === "zh"
      ? [
          "网格基线已校准。",
          "弹性时长调至 340 ms。",
          "暗色对比度通过检查。",
          "准备导出代码。",
        ]
      : [
          "Baseline aligned.",
          "Spring set to 340 ms.",
          "Dark contrast verified.",
          "Ready to export.",
        ];
  const [count, setCount] = useState(2);
  return (
    <div
      className="rm-scf"
      data-craft="stream-chat-follow"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--scf-ms": `${ms}ms`, "--scf-r": `${rise}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-scf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-scf[data-dark="true"],[data-theme="dark"] .rm-scf{background:#111112;color:#F4F4F5}
        .rm-scf *{box-sizing:border-box}
        .scf-feed{width:62cqw;min-height:30cqw;background:#FFFFFF;border-radius:3.6cqw;padding:3.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;justify-content:flex-end;gap:1.6cqw}
        .rm-scf[data-dark="true"] .scf-feed,[data-theme="dark"] .rm-scf .scf-feed{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .scf-msg{padding:1.6cqw 2.4cqw;border-radius:2.2cqw;background:rgba(128,128,128,.09);font-size:2.8cqw;align-self:flex-start;animation:scf-in var(--scf-ms) var(--settle)}
        .scf-msg:last-child{background:#18181B;color:#FFFFFF;align-self:flex-end}
        .rm-scf[data-dark="true"] .scf-msg:last-child,[data-theme="dark"] .rm-scf .scf-msg:last-child{background:#E0311F;color:#FFFFFF}
        @keyframes scf-in{from{opacity:0;transform:translateY(var(--scf-r))}to{opacity:1;transform:none}}
        .scf-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.68cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-scf *{animation:none!important}}
      `}</style>
      <div className="scf-feed" aria-live="polite">
        {pool.slice(0, count).map((m) => (
          <div key={m} className="scf-msg">
            {m}
          </div>
        ))}
      </div>
      <button
        type="button"
        className="scf-btn"
        onClick={() => setCount((c) => (c >= pool.length ? 1 : c + 1))}
      >
        {lang === "zh"
          ? `追加回复 (${count}/${pool.length})`
          : `Append (${count}/${pool.length})`}
      </button>
    </div>
  );
}
