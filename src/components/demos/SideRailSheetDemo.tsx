"use client";
import React, { useState } from "react";

export function SideRailSheetDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  stagger = 32,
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
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);

  const chapters =
    lang === "zh"
      ? ["01 · 概览", "02 · 网格", "03 · 动效", "04 · 导出"]
      : ["01 · Overview", "02 · Grid", "03 · Motion", "04 · Export"];

  const [open, setOpen] = useState(false);

  return (
    <div
      className="rm-srs"
      data-dark={dark}
      style={{ "--srs-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-srs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-srs[data-dark="true"],[data-theme="dark"] .rm-srs{background:#111112;color:#F4F4F5}
        .rm-srs *{box-sizing:border-box}
        .srs-win{position:relative;width:68cqw;height:48cqw;border-radius:3.6cqw;overflow:hidden;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);padding:4cqw 4.4cqw;display:flex;flex-direction:column;justify-content:space-between}
        .rm-srs[data-dark="true"] .srs-win,[data-theme="dark"] .rm-srs .srs-win{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .srs-top{display:flex;justify-content:space-between;align-items:center}
        .srs-top strong{font-size:2.9cqw;font-weight:660}
        .srs-menu{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2cqw;font-weight:580;padding:.8cqw 2.2cqw;border-radius:99px;cursor:pointer}
        .srs-body{display:flex;flex-direction:column;gap:1.6cqw}
        .srs-body i{height:2.1cqw;border-radius:99px;background:rgba(128,128,128,.12)}
        .srs-body i:first-child{width:55%;background:rgba(128,128,128,.22)}
        .srs-body i:last-child{width:78%}
        .srs-dim{position:absolute;inset:0;background:rgba(0,0,0,.18);opacity:0;pointer-events:none;transition:opacity calc(var(--srs-ms) * .85) ease}
        .srs-win[data-open="true"] .srs-dim{opacity:1;pointer-events:auto}
        .srs-drawer{position:absolute;top:0;right:0;bottom:0;width:44%;background:#FFFFFF;border-left:1px solid rgba(0,0,0,.06);padding:3.8cqw 3.4cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:-1.8cqw 0 4cqw rgba(0,0,0,.14);transform:translateX(104%);transition:transform var(--srs-ms) cubic-bezier(.22,1,.36,1)}
        .rm-srs[data-dark="true"] .srs-drawer,[data-theme="dark"] .rm-srs .srs-drawer{background:#27272A;border-left-color:rgba(255,255,255,.08)}
        .srs-win[data-open="true"] .srs-drawer{transform:none}
        .srs-list{display:flex;flex-direction:column;gap:1.6cqw}
        .srs-item{font-size:2.35cqw;font-weight:580;padding:1cqw 0;border-bottom:1px solid rgba(128,128,128,.1);transition:opacity var(--srs-ms) ease,transform var(--srs-ms) cubic-bezier(.22,1,.36,1)}
        .srs-win[data-open="false"] .srs-item{opacity:0;transform:translateX(2.4cqw)}
        .srs-close{appearance:none;border:0;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2cqw;font-weight:600;padding:1.2cqw 2cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-srs *{transition:none!important}}
      `}</style>

      <div className="srs-win" data-open={open}>
        <div className="srs-top">
          <strong>{lang === "zh" ? "设计手册" : "Handbook"}</strong>
          <button type="button" className="srs-menu" onClick={() => setOpen(true)}>
            {lang === "zh" ? "目录" : "Index"}
          </button>
        </div>

        <div className="srs-body" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="srs-dim" onClick={() => setOpen(false)} aria-hidden />

        <aside className="srs-drawer" aria-hidden={!open}>
          <div className="srs-list">
            {chapters.map((c, i) => (
              <div
                key={c}
                className="srs-item"
                style={{ transitionDelay: open ? `${i * stg}ms` : "0ms" }}
              >
                {c}
              </div>
            ))}
          </div>
          <button type="button" className="srs-close" onClick={() => setOpen(false)}>
            {lang === "zh" ? "收起" : "Close"}
          </button>
        </aside>
      </div>
    </div>
  );
}
