"use client";
import React, { useState } from "react";

export function UnderlineTabGlideDemo({
  lang = "zh",
  sceneId = "light",
  duration = 300,
  thickness = 2,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  thickness?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const tabs =
    lang === "zh"
      ? [
          { t: "概览", b: "瑞士极简动效强调克制、连续与物理惯性。" },
          { t: "规范", b: "所有组件遵循 4:3 容器比例与等宽数字对齐。" },
          { t: "导出", b: "一键复制源码或提示词即可无缝落地。" },
        ]
      : [
          { t: "Overview", b: "Swiss motion favors calm, continuous physics." },
          {
            t: "Spec",
            b: "Every study scales cleanly inside a 4:3 container.",
          },
          { t: "Export", b: "Copy source or prompt in one click to ship." },
        ];
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const pick = (i: number) => {
    if (i === idx) return;
    setDir(i > idx ? 1 : -1);
    setIdx(i);
  };
  return (
    <div
      className="rm-utg"
      data-craft="underline-tab-glide"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--utg-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-utg{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-utg[data-dark="true"],[data-theme="dark"] .rm-utg{background:#111112;color:#F4F4F5}
        .rm-utg *{box-sizing:border-box}
        .utg-card{width:64cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:3cqw}
        .rm-utg[data-dark="true"] .utg-card,[data-theme="dark"] .rm-utg .utg-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .utg-bar{position:relative;display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid rgba(128,128,128,.14)}
        .utg-btn{appearance:none;min-height:7.35cqw;border:0;background:transparent;color:inherit;font:inherit;font-size:2.92cqw;font-weight:580;padding:0 0 2.2cqw;cursor:pointer;opacity:.5;transition:opacity 180ms ease}
        .utg-btn[aria-selected="true"]{opacity:1;font-weight:660}
        .utg-line{position:absolute;bottom:-1px;left:0;width:33.333%;background:#E0311F;border-radius:99px;transition:transform var(--utg-ms) var(--settle)}
        .utg-body{min-height:9cqw;font-size:2.92cqw;line-height:1.58;opacity:.7;animation:utg-in var(--utg-ms) var(--settle)}
        @keyframes utg-in{from{opacity:0;transform:translateX(calc(var(--utg-d,1) * 14px))}to{opacity:.7;transform:none}}
        @media(prefers-reduced-motion:reduce){.rm-utg *{animation:none!important;transition:none!important}}
      `}</style>
      <div className="utg-card">
        <div className="utg-bar" role="tablist">
          {tabs.map((tab, i) => (
            <button
              key={tab.t}
              type="button"
              role="tab"
              aria-selected={idx === i}
              className="utg-btn"
              onClick={() => pick(i)}
            >
              {tab.t}
            </button>
          ))}
          <span
            className="utg-line"
            style={{
              height: `${thickness}px`,
              transform: `translateX(${idx * 100}%)`,
            }}
            aria-hidden
          />
        </div>
        <div
          key={idx}
          className="utg-body"
          style={{ "--utg-d": dir } as React.CSSProperties}
        >
          {tabs[idx].b}
        </div>
      </div>
    </div>
  );
}
