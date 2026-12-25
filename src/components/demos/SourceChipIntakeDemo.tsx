"use client";
import React, { useState } from "react";

export function SourceChipIntakeDemo({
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
      ? ["网格笔记", "字体手册", "动效论文", "色彩规范"]
      : ["Grid Notes", "Type Spec", "Motion Paper", "Color Rules"];
  const [count, setCount] = useState(2);
  return (
    <div
      className="rm-sci"
      data-craft="source-chip-intake"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--sci-ms": `${ms}ms`, "--sci-r": `${rise}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-sci{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-sci[data-dark="true"],[data-theme="dark"] .rm-sci{background:#111112;color:#F4F4F5}
        .rm-sci *{box-sizing:border-box}
        .sci-card{width:62cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:2.6cqw}
        .rm-sci[data-dark="true"] .sci-card,[data-theme="dark"] .rm-sci .sci-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .sci-head{display:flex;justify-content:space-between;align-items:center}
        .sci-head strong{font-size:3.21cqw;font-weight:640}
        .sci-head span{font-size:2.64cqw;opacity:.68;font-weight:600}
        .sci-chips{display:flex;flex-wrap:wrap;gap:1.2cqw}
        .sci-chip{padding:1cqw 2.2cqw;border-radius:99px;background:rgba(128,128,128,.12);font-size:2.72cqw;font-weight:560;animation:sci-in var(--sci-ms) cubic-bezier(.34,1.35,.64,1)}
        @keyframes sci-in{from{opacity:0;transform:translateY(var(--sci-r)) scale(.88)}to{opacity:1;transform:none}}
        .sci-add{appearance:none;border:0;padding:1.48cqw 2.2cqw;border-radius:99px;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:620;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-sci *{animation:none!important}}
      `}</style>
      <div className="sci-card">
        <div className="sci-head">
          <strong>{lang === "zh" ? "参考来源" : "Sources"}</strong>
          <span>
            {count}/{pool.length}
          </span>
        </div>
        <div className="sci-chips">
          {pool.slice(0, count).map((c) => (
            <span key={c} className="sci-chip">
              {c}
            </span>
          ))}
          <button
            type="button"
            className="sci-add"
            onClick={() => setCount((v) => (v >= pool.length ? 1 : v + 1))}
          >
            {count >= pool.length ? (lang === "zh" ? "重置" : "Reset") : "+"}
          </button>
        </div>
      </div>
    </div>
  );
}
