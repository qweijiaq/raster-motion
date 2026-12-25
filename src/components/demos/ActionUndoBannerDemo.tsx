"use client";
import React, { useState } from "react";

export function ActionUndoBannerDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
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
  const [archived, setArchived] = useState(false);
  return (
    <div
      className="rm-aub"
      data-craft="action-undo-banner"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--aub-ms": `${ms}ms`, "--aub-r": `${rise}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-aub{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-aub[data-dark="true"],[data-theme="dark"] .rm-aub{background:#111112;color:#F4F4F5}
        .rm-aub *{box-sizing:border-box}
        .aub-card{width:62cqw;background:#FFFFFF;border-radius:3.4cqw;padding:3.8cqw 4.2cqw;box-shadow:0 2cqw 4.2cqw -1.6cqw rgba(0,0,0,.1);display:flex;align-items:center;justify-content:space-between}
        .rm-aub[data-dark="true"] .aub-card,[data-theme="dark"] .rm-aub .aub-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .aub-card strong{font-size:3.17cqw;font-weight:620}
        .aub-card span{display:block;font-size:2.6cqw;opacity:.5;margin-top:.4cqw}
        .aub-act{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        .aub-toast{width:54cqw;padding:1.8cqw 3cqw;border-radius:99px;background:#18181B;color:#FFFFFF;display:flex;align-items:center;justify-content:space-between;font-size:2.72cqw;box-shadow:0 1.6cqw 3.4cqw -0.8cqw rgba(0,0,0,.28);transition:transform var(--aub-ms) var(--settle),opacity var(--aub-ms) ease}
        .rm-aub[data-dark="true"] .aub-toast,[data-theme="dark"] .rm-aub .aub-toast{background:#F4F4F5;color:#111112}
        .aub-toast[data-show="false"]{opacity:0;transform:translateY(var(--aub-r)) scale(.95);pointer-events:none}
        .aub-undo{appearance:none;border:0;background:transparent;color:#E0311F;font:inherit;font-weight:660;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-aub *{transition:none!important}}
      `}</style>
      <div className="aub-card">
        <div>
          <strong>{lang === "zh" ? "季度报告" : "Quarterly Note"}</strong>
          <span>
            {archived
              ? lang === "zh"
                ? "已移入归档"
                : "Archived"
              : lang === "zh"
                ? "编辑中"
                : "Draft"}
          </span>
        </div>
        <button
          type="button"
          className="aub-act"
          onClick={() => setArchived((v) => !v)}
        >
          {archived
            ? lang === "zh"
              ? "已归档"
              : "Done"
            : lang === "zh"
              ? "归档"
              : "Archive"}
        </button>
      </div>
      <div
        className="aub-toast"
        inert={!archived}
        data-show={archived}
        aria-live="polite"
      >
        <span>{lang === "zh" ? "已归档 1 篇文档" : "Document archived"}</span>
        <button
          type="button"
          className="aub-undo"
          onClick={() => setArchived(false)}
        >
          {lang === "zh" ? "撤销" : "Undo"}
        </button>
      </div>
    </div>
  );
}
