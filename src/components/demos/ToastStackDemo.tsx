"use client";
import React, { useState } from "react";

export function ToastStackDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  gap = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  gap?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const samples =
    lang === "zh"
      ? [
          { t: "已保存草稿", s: "刚刚" },
          { t: "导出完成 · SVG", s: "1 分钟前" },
          { t: "已同步至云端", s: "2 分钟前" },
        ]
      : [
          { t: "Draft saved", s: "Just now" },
          { t: "Exported · SVG", s: "1m ago" },
          { t: "Synced to cloud", s: "2m ago" },
        ];

  const [count, setCount] = useState(3);
  const [expanded, setExpanded] = useState(false);

  const visible = samples.slice(0, count);

  return (
    <div
      className="rm-ts"
      data-craft="toast-stack"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-ts{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6cqw 5cqw 5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ts[data-dark="true"],[data-theme="dark"] .rm-ts{background:#111112;color:#F4F4F5}
        .rm-ts *{box-sizing:border-box}
        .ts-stack{position:relative;width:62cqw;height:42cqw}
        .ts-item{position:absolute;left:0;right:0;bottom:0;height:12.5cqw;background:#FFFFFF;border-radius:2.6cqw;padding:0 3.4cqw;display:flex;align-items:center;justify-content:space-between;box-shadow:0 1.8cqw 3.8cqw -1.4cqw rgba(0,0,0,.14),0 .3cqw .8cqw rgba(0,0,0,.04);transform-origin:50% 100%;cursor:pointer}
        .rm-ts[data-dark="true"] .ts-item,[data-theme="dark"] .rm-ts .ts-item{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2cqw 4.2cqw -1.4cqw rgba(0,0,0,.6)}
        .ts-item strong{font-size:3.09cqw;font-weight:620;display:flex;align-items:center;gap:1.8cqw}
        .ts-item i{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F;flex:none}
        .ts-item span{font-size:2.64cqw;opacity:.68;font-weight:500}
        .ts-bar{display:flex;gap:1.4cqw}
        .ts-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.68cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 160ms ease,transform 140ms ease}
        .ts-btn:hover{background:rgba(128,128,128,.2)}
        .ts-btn:active{transform:scale(.95)}
        @media(prefers-reduced-motion:reduce){.rm-ts *{transition:none!important}}
      `}</style>

      <div
        className="ts-stack"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setExpanded(true);
        }}
        onPointerLeave={() => setExpanded(false)}
      >
        {visible.map((item, i) => {
          const depth = visible.length - 1 - i;
          const y = expanded ? -depth * (12.5 + gap * 0.2) : -depth * 3.1;
          const sc = expanded ? 1 : 1 - depth * 0.055;
          return (
            <button
              key={item.t}
              type="button"
              className="ts-item"
              style={{
                zIndex: i + 1,
                opacity: 1 - depth * 0.14,
                transform: `translateY(${y.toFixed(2)}cqw) scale(${sc.toFixed(3)})`,
                transition: `transform ${ms}ms var(--settle), opacity ${ms}ms ease`,
              }}
              onClick={() => setExpanded((v) => !v)}
            >
              <strong>
                <i aria-hidden />
                {item.t}
              </strong>
              <span>{item.s}</span>
            </button>
          );
        })}
      </div>

      <div className="ts-bar">
        <button
          type="button"
          className="ts-btn"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded
            ? lang === "zh"
              ? "叠起"
              : "Stack"
            : lang === "zh"
              ? "展开查看"
              : "Fan out"}
        </button>
        <button
          type="button"
          className="ts-btn"
          onClick={() => setCount((c) => (c >= 3 ? 1 : c + 1))}
        >
          {lang === "zh" ? `推送 (${count}/3)` : `Push (${count}/3)`}
        </button>
      </div>
    </div>
  );
}
