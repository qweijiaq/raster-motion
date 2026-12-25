"use client";
import React, { useState } from "react";

export function BreadcrumbTrailDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
  travel = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const levels =
    lang === "zh"
      ? [
          { name: "组件库", desc: "根目录 · 4 个专题" },
          { name: "交互原语", desc: "二级目录 · 12 项研究" },
          { name: "面包屑路径", desc: "当前节点 · 方向感过渡" },
        ]
      : [
          { name: "Library", desc: "Root · 4 collections" },
          { name: "Primitives", desc: "Level 2 · 12 studies" },
          { name: "Breadcrumbs", desc: "Current · Directional slide" },
        ];

  const [depth, setDepth] = useState(2);
  const [dir, setDir] = useState(1);

  const go = (next: number) => {
    if (next === depth) return;
    setDir(next > depth ? 1 : -1);
    setDepth(next);
  };

  return (
    <div
      className="rm-bct"
      data-craft="breadcrumb-trail"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--bct-ms": `${ms}ms`,
          "--bct-t": `${travel}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-bct{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-bct[data-dark="true"],[data-theme="dark"] .rm-bct{background:#111112;color:#F4F4F5}
        .rm-bct *{box-sizing:border-box}
        .bct-card{width:68cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.2cqw 4.6cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;gap:3.2cqw}
        .rm-bct[data-dark="true"] .bct-card,[data-theme="dark"] .rm-bct .bct-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .bct-nav{display:flex;align-items:center;gap:.8cqw;flex-wrap:wrap}
        .bct-crumb{appearance:none;min-height:7.35cqw;border:0;background:transparent;color:inherit;font:inherit;font-size:2.76cqw;font-weight:560;padding:1.48cqw 1.4cqw;border-radius:99px;cursor:pointer;opacity:.5;transition:background-color 180ms ease,opacity 180ms ease,color 180ms ease}
        .bct-crumb[aria-current="page"]{opacity:1;background:rgba(128,128,128,.12);font-weight:640}
        .bct-sep{opacity:.28;font-size:2.64cqw}
        .bct-stage{overflow:hidden;border-top:1px solid rgba(128,128,128,.12);padding-top:2.8cqw}
        .bct-title{animation:bct-in var(--bct-ms) var(--settle)}
        @keyframes bct-in{from{opacity:0;transform:translateX(calc(var(--bct-dir, 1) * var(--bct-t)))}to{opacity:1;transform:none}}
        .bct-title strong{display:block;font-size:4.2cqw;font-weight:680;letter-spacing:-.025em}
        .bct-title span{display:block;margin-top:.8cqw;font-size:2.76cqw;opacity:.52}
        .bct-foot{display:flex;justify-content:space-between;align-items:center}
        .bct-btns{display:flex;gap:1cqw}
        .bct-btns button{appearance:none;min-height:7.35cqw;border:0;background:rgba(128,128,128,.1);color:inherit;font:inherit;font-size:2.6cqw;font-weight:580;padding:1.48cqw 1.8cqw;border-radius:99px;cursor:pointer}
        .bct-btns button:disabled{opacity:.3;cursor:default}
        .bct-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-bct *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="bct-card">
        <nav
          className="bct-nav"
          aria-label={lang === "zh" ? "路径导航" : "Breadcrumb"}
        >
          {levels.slice(0, depth + 1).map((lv, i) => (
            <React.Fragment key={lv.name}>
              {i > 0 && (
                <span className="bct-sep" aria-hidden>
                  /
                </span>
              )}
              <button
                type="button"
                className="bct-crumb"
                aria-current={i === depth ? "page" : undefined}
                onClick={() => go(i)}
              >
                {lv.name}
              </button>
            </React.Fragment>
          ))}
        </nav>

        <div className="bct-stage">
          <div
            key={depth}
            className="bct-title"
            style={{ "--bct-dir": dir } as React.CSSProperties}
          >
            <strong>{levels[depth].name}</strong>
            <span>{levels[depth].desc}</span>
          </div>
        </div>

        <div className="bct-foot">
          <div className="bct-btns">
            <button
              type="button"
              disabled={depth === 0}
              onClick={() => go(depth - 1)}
            >
              {lang === "zh" ? "← 返回" : "← Back"}
            </button>
            <button
              type="button"
              disabled={depth === levels.length - 1}
              onClick={() => go(depth + 1)}
            >
              {lang === "zh" ? "深入 →" : "Enter →"}
            </button>
          </div>
          <i className="bct-dot" aria-hidden />
        </div>
      </div>
    </div>
  );
}
