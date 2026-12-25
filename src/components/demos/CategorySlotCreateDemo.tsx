"use client";
import React, { useState } from "react";

export function CategorySlotCreateDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  rise = 8,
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
      ? ["排版", "网格", "物理", "色彩"]
      : ["Type", "Grid", "Physics", "Color"];
  const [n, setN] = useState(2);
  return (
    <div
      className="rm-csc"
      data-craft="category-slot-create"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--csc-ms": `${ms}ms`, "--csc-r": `${rise}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-csc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-csc[data-dark="true"],[data-theme="dark"] .rm-csc{background:#111112;color:#F4F4F5}
        .rm-csc *{box-sizing:border-box}
        .csc-card{width:54cqw;background:#FFFFFF;border-radius:3.6cqw;padding:3.8cqw 4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:1.8cqw}
        .rm-csc[data-dark="true"] .csc-card,[data-theme="dark"] .rm-csc .csc-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .csc-item{padding:1.4cqw 2.2cqw;border-radius:2cqw;background:rgba(128,128,128,.08);font-size:2.88cqw;font-weight:580;display:flex;align-items:center;gap:1.4cqw;animation:csc-in var(--csc-ms) cubic-bezier(.34,1.35,.64,1)}
        .csc-item i{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F}
        @keyframes csc-in{from{opacity:0;transform:translateY(var(--csc-r)) scale(.92)}to{opacity:1;transform:none}}
        .csc-btn{appearance:none;min-height:7.35cqw;border:0;align-self:flex-start;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.64cqw;font-weight:600;padding:1.48cqw 2.2cqw;border-radius:99px;cursor:pointer}
        .rm-csc[data-dark="true"] .csc-btn,[data-theme="dark"] .rm-csc .csc-btn{background:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-csc *{animation:none!important}}
      `}</style>
      <div className="csc-card">
        {pool.slice(0, n).map((c) => (
          <div key={c} className="csc-item">
            <i aria-hidden />
            <span>{c}</span>
          </div>
        ))}
        <button
          type="button"
          className="csc-btn"
          onClick={() => setN((v) => (v >= pool.length ? 2 : v + 1))}
        >
          {n >= pool.length
            ? lang === "zh"
              ? "重置"
              : "Reset"
            : lang === "zh"
              ? "+ 新建分类"
              : "+ Add Category"}
        </button>
      </div>
    </div>
  );
}
