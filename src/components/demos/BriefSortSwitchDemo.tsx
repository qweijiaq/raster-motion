"use client";
import React, { useState } from "react";

export function BriefSortSwitchDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  stagger = 24,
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
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);
  const items =
    lang === "zh"
      ? [
          { id: "a", t: "春季刊排版", p: 2, n: 1 },
          { id: "b", t: "动效组件库", p: 1, n: 2 },
          { id: "c", t: "品牌色规范", p: 3, n: 3 },
        ]
      : [
          { id: "a", t: "Spring Issue", p: 2, n: 1 },
          { id: "b", t: "Motion Library", p: 1, n: 2 },
          { id: "c", t: "Brand Colors", p: 3, n: 3 },
        ];
  const [byPri, setByPri] = useState(false);
  const sorted = [...items].sort((x, y) => (byPri ? x.p - y.p : x.n - y.n));
  return (
    <div
      className="rm-bss2"
      data-craft="brief-sort-switch"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--bss2-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-bss2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-bss2[data-dark="true"],[data-theme="dark"] .rm-bss2{background:#111112;color:#F4F4F5}
        .rm-bss2 *{box-sizing:border-box}
        .bss2-box{position:relative;width:58cqw;height:27cqw}
        .bss2-row{position:absolute;left:0;right:0;top:0;height:7.6cqw;border-radius:2cqw;padding:0 3cqw;background:#FFFFFF;box-shadow:0 .8cqw 2cqw -0.8cqw rgba(0,0,0,.08);display:flex;align-items:center;justify-content:space-between;font-size:2.92cqw;font-weight:580;transition:transform var(--bss2-ms) var(--settle)}
        .rm-bss2[data-dark="true"] .bss2-row,[data-theme="dark"] .rm-bss2 .bss2-row{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .bss2-row span{font-size:2.52cqw;font-weight:660;color:#E0311F}
        .bss2-btn{appearance:none;min-height:7.35cqw;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-bss2 *{transition:none!important}}
      `}</style>
      <div className="bss2-box">
        {items.map((it, i) => (
          <div
            key={it.id}
            className="bss2-row"
            style={{
              transform: `translateY(${sorted.findIndex((x) => x.id === it.id) * 9.2}cqw)`,
              transitionDelay: `${i * stg}ms`,
            }}
          >
            <strong>{it.t}</strong>
            <span>P{it.p}</span>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="bss2-btn"
        onClick={() => setByPri((v) => !v)}
      >
        {byPri
          ? lang === "zh"
            ? "按默认排序"
            : "Default Order"
          : lang === "zh"
            ? "按优先级排序"
            : "Sort by Priority"}
      </button>
    </div>
  );
}
