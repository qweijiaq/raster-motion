"use client";
import React, { useState } from "react";

export function CommandCursorGlideDemo({
  lang = "zh",
  sceneId = "light",
  duration = 260,
  travel = 8,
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
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));
  const cmds =
    lang === "zh"
      ? [
          { t: "新建组件研究", k: "N" },
          { t: "切换暗色主题", k: "D" },
          { t: "复制提示词", k: "C" },
          { t: "导出源码", k: "E" },
        ]
      : [
          { t: "New Motion Study", k: "N" },
          { t: "Toggle Dark Mode", k: "D" },
          { t: "Copy Prompt", k: "C" },
          { t: "Export Source", k: "E" },
        ];
  const [idx, setIdx] = useState(0);
  return (
    <div
      className="rm-ccg"
      data-craft="command-cursor-glide"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--ccg-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-ccg{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-ccg[data-dark="true"],[data-theme="dark"] .rm-ccg{background:#111112;color:#F4F4F5}
        .rm-ccg *{box-sizing:border-box}
        .ccg-box{width:62cqw;background:#FFFFFF;border-radius:3.6cqw;padding:1.6cqw;box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.14)}
        .rm-ccg[data-dark="true"] .ccg-box,[data-theme="dark"] .rm-ccg .ccg-box{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .ccg-list{position:relative;display:flex;flex-direction:column}
        .ccg-bar{position:absolute;left:0;right:0;top:0;height:8.8cqw;border-radius:2cqw;background:rgba(224,49,31,.1);pointer-events:none;transition:transform var(--ccg-ms) var(--settle)}
        .ccg-row{appearance:none;border:0;background:transparent;color:inherit;font:inherit;position:relative;z-index:1;height:8.8cqw;padding:0 2.4cqw;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-size:2.92cqw;font-weight:580;transition:transform var(--ccg-ms) ease}
        .ccg-row kbd{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:2.48cqw;padding:.35cqw 1cqw;border-radius:.8cqw;background:rgba(128,128,128,.12);opacity:.65}
        @media(prefers-reduced-motion:reduce){.rm-ccg *{transition:none!important}}
      `}</style>
      <div className="ccg-box">
        <div className="ccg-list">
          <div
            className="ccg-bar"
            style={{ transform: `translateY(${(idx * 8.8).toFixed(2)}cqw)` }}
            aria-hidden
          />
          {cmds.map((c, i) => (
            <button
              key={c.t}
              type="button"
              className="ccg-row"
              style={{
                transform:
                  idx === i ? `translateX(${travel * 0.25}px)` : "none",
                color: idx === i ? "#E0311F" : undefined,
              }}
              onPointerEnter={() => setIdx(i)}
              onClick={() => setIdx(i)}
            >
              <span>{c.t}</span>
              <kbd>⌘{c.k}</kbd>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
