"use client";
import React, { useState } from "react";

export function PriorityFilterExitDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  stagger = 30,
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
    : Math.max(140, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);
  const items =
    lang === "zh"
      ? [
          { t: "发布前视觉核验", u: true },
          { t: "整理旧版草稿", u: false },
          { t: "修复焦点环对比", u: true },
          { t: "更新周报归档", u: false },
        ]
      : [
          { t: "Pre-launch visual audit", u: true },
          { t: "Tidy old drafts", u: false },
          { t: "Fix focus ring contrast", u: true },
          { t: "Archive weekly notes", u: false },
        ];
  const [onlyUrgent, setOnlyUrgent] = useState(false);
  return (
    <div
      className="rm-pfe"
      data-craft="priority-filter-exit"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--pfe-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-pfe{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-pfe[data-dark="true"],[data-theme="dark"] .rm-pfe{background:#111112;color:#F4F4F5}
        .rm-pfe *{box-sizing:border-box}
        .pfe-card{width:64cqw;background:#FFFFFF;border-radius:3.6cqw;padding:3.8cqw 4.2cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:2cqw}
        .rm-pfe[data-dark="true"] .pfe-card,[data-theme="dark"] .rm-pfe .pfe-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .pfe-head{display:flex;justify-content:space-between;align-items:center}
        .pfe-head strong{font-size:3.25cqw;font-weight:640}
        .pfe-toggle{appearance:none;min-height:7.35cqw;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.6cqw;font-weight:600;padding:1.48cqw 2cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease}
        .pfe-toggle[aria-pressed="true"]{background:#E0311F;color:#FFFFFF}
        .pfe-row{display:grid;grid-template-rows:1fr;transition:grid-template-rows var(--pfe-ms) var(--settle),opacity calc(var(--pfe-ms) * .7) ease}
        .pfe-row[data-hide="true"]{grid-template-rows:0fr;opacity:0}
        .pfe-inner{overflow:hidden}
        .pfe-item{height:7.6cqw;display:flex;align-items:center;gap:1.8cqw;border-bottom:1px solid rgba(128,128,128,.1);font-size:2.92cqw;font-weight:560}
        .pfe-row:last-child .pfe-item{border-bottom:0}
        .pfe-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;background:rgba(128,128,128,.3)}
        .pfe-dot[data-u="true"]{background:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-pfe *{transition:none!important}}
      `}</style>
      <div className="pfe-card">
        <div className="pfe-head">
          <strong>{lang === "zh" ? "优先级清单" : "Priority Queue"}</strong>
          <button
            type="button"
            className="pfe-toggle"
            aria-pressed={onlyUrgent}
            onClick={() => setOnlyUrgent((v) => !v)}
          >
            {onlyUrgent
              ? lang === "zh"
                ? "仅看紧急 ✓"
                : "Urgent ✓"
              : lang === "zh"
                ? "筛选紧急"
                : "Urgent Only"}
          </button>
        </div>
        <div>
          {items.map((it, i) => (
            <div
              key={it.t}
              className="pfe-row"
              data-hide={onlyUrgent && !it.u}
              style={{ transitionDelay: `${i * stg}ms` }}
            >
              <div className="pfe-inner">
                <div className="pfe-item">
                  <i className="pfe-dot" data-u={it.u} aria-hidden />
                  <span>{it.t}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
