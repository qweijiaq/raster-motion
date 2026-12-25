"use client";
import React, { useState } from "react";

export function BookmarkFoldTabDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  fold = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  fold?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const [saved, setSaved] = useState(true);
  return (
    <div
      className="rm-bft"
      data-craft="bookmark-fold-tab"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--bft-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-bft{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-bft[data-dark="true"],[data-theme="dark"] .rm-bft{background:#111112;color:#F4F4F5}
        .rm-bft *{box-sizing:border-box}
        .bft-card{position:relative;width:58cqw;height:38cqw;background:#FFFFFF;border-radius:3.4cqw;padding:4.6cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
        .rm-bft[data-dark="true"] .bft-card,[data-theme="dark"] .rm-bft .bft-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .bft-tab{position:absolute;right:0;top:5cqw;height:6.6cqw;background:#E0311F;border-radius:1.4cqw 0 0 1.4cqw;transition:width var(--bft-ms) var(--settle)}
        .bft-card strong{font-size:3.6cqw;font-weight:680}
        .bft-btn{appearance:none;border:0;align-self:flex-start;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-bft *{transition:none!important}}
      `}</style>
      <div className="bft-card">
        <span
          className="bft-tab"
          style={{ width: saved ? `${fold * 0.65}cqw` : "0cqw" }}
          aria-hidden
        />
        <strong>{lang === "zh" ? "页边折签" : "Margin Tab"}</strong>
        <button
          type="button"
          className="bft-btn"
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
        >
          {saved
            ? lang === "zh"
              ? "收回页签"
              : "Remove Tab"
            : lang === "zh"
              ? "折入页签"
              : "Fold Tab"}
        </button>
      </div>
    </div>
  );
}
