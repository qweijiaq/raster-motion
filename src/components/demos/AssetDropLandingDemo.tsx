"use client";
import React, { useState } from "react";

export function AssetDropLandingDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
  lift = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));
  const [inserted, setInserted] = useState(false);
  return (
    <div
      className="rm-adl"
      data-craft="asset-drop-landing"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--adl-ms": `${ms}ms`, "--adl-l": `${lift}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-adl{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-adl[data-dark="true"],[data-theme="dark"] .rm-adl{background:#111112;color:#F4F4F5}
        .rm-adl *{box-sizing:border-box}
        .adl-row{display:flex;align-items:center;gap:2cqw;height:18cqw}
        .adl-slot{overflow:hidden;transition:width var(--adl-ms) var(--settle),opacity var(--adl-ms) ease,transform var(--adl-ms) cubic-bezier(.34,1.32,.64,1);border-radius:2.4cqw;height:16cqw;background:#E0311F;color:#FFFFFF;display:grid;place-items:center;font-size:2.96cqw;font-weight:700}
        .adl-slot[data-in="false"]{width:0;opacity:0;transform:translateY(calc(var(--adl-l) * -1)) scale(.8);margin-right:-2cqw}
        .adl-slot[data-in="true"]{width:14cqw;opacity:1;transform:none}
        .adl-tile{width:14cqw;height:16cqw;border-radius:2.4cqw;background:#FFFFFF;box-shadow:0 1.4cqw 3cqw -1cqw rgba(0,0,0,.1);display:grid;place-items:center;font-size:2.8cqw;font-weight:620;opacity:.75}
        .rm-adl[data-dark="true"] .adl-tile,[data-theme="dark"] .rm-adl .adl-tile{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .adl-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.8cqw;border-radius:99px;cursor:pointer}
        .rm-adl[data-dark="true"] .adl-btn,[data-theme="dark"] .rm-adl .adl-btn{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-adl *{transition:none!important}}
      `}</style>
      <div className="adl-row">
        <div className="adl-slot" data-in={inserted}>
          NEW
        </div>
        {["01", "02", "03"].map((n) => (
          <div key={n} className="adl-tile">
            {n}
          </div>
        ))}
      </div>
      <button
        type="button"
        className="adl-btn"
        onClick={() => setInserted((v) => !v)}
      >
        {inserted
          ? lang === "zh"
            ? "移除新项"
            : "Remove"
          : lang === "zh"
            ? "插入新素材"
            : "Insert Asset"}
      </button>
    </div>
  );
}
