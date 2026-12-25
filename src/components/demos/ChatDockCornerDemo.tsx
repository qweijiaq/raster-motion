"use client";
import React, { useState } from "react";

export function ChatDockCornerDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  rise = 12,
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
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rm-cdc"
      data-craft="chat-dock-corner"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--cdc-ms": `${ms}ms`, "--cdc-r": `${rise}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-cdc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-cdc[data-dark="true"],[data-theme="dark"] .rm-cdc{background:#111112;color:#F4F4F5}
        .rm-cdc *{box-sizing:border-box}
        .cdc-win{position:relative;width:66cqw;height:46cqw;border-radius:3.6cqw;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);padding:4cqw;overflow:hidden}
        .rm-cdc[data-dark="true"] .cdc-win,[data-theme="dark"] .rm-cdc .cdc-win{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .cdc-lines{display:flex;flex-direction:column;gap:1.8cqw}
        .cdc-lines i{height:2.2cqw;border-radius:99px;background:rgba(128,128,128,.12)}
        .cdc-lines i:first-child{width:46%;background:rgba(128,128,128,.22)}
        .cdc-panel{position:absolute;right:3cqw;bottom:3cqw;background:#18181B;color:#FFFFFF;overflow:hidden;box-shadow:0 1.8cqw 3.8cqw -1cqw rgba(0,0,0,.3);transition:all var(--cdc-ms) var(--settle)}
        .rm-cdc[data-dark="true"] .cdc-panel,[data-theme="dark"] .rm-cdc .cdc-panel{background:#E0311F}
        .cdc-panel[data-o="false"]{width:16cqw;height:7.6cqw;border-radius:99px}
        .cdc-panel[data-o="true"]{width:38cqw;height:22cqw;border-radius:2.8cqw;transform:translateY(calc(var(--cdc-r) * -.1))}
        .cdc-trig{appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-size:2.72cqw;font-weight:620;width:100%;height:7.6cqw;cursor:pointer;display:flex;align-items:center;justify-content:center}
        .cdc-body{padding:0 2.8cqw 2.4cqw;font-size:2.64cqw;opacity:.85;line-height:1.45}
        @media(prefers-reduced-motion:reduce){.rm-cdc *{transition:none!important}}
      `}</style>
      <div className="cdc-win">
        <div className="cdc-lines" aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <div className="cdc-panel" data-o={open}>
          <button
            type="button"
            className="cdc-trig"
            onClick={() => setOpen((v) => !v)}
          >
            {open
              ? lang === "zh"
                ? "收起对话 ×"
                : "Close ×"
              : lang === "zh"
                ? "对话 ↗"
                : "Chat ↗"}
          </button>
          {open && (
            <div className="cdc-body">
              {lang === "zh"
                ? "已停靠右下角，随时收起不打断阅读。"
                : "Docked neatly without blocking the page."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
