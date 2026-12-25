"use client";
import React, { useState } from "react";

export function FaqPlusMorphDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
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
          { q: "为何优先使用 CSS？", a: "合成层动画更轻盈，且不阻塞主线程。" },
          {
            q: "如何尊重减少动效？",
            a: "监听 prefers-reduced-motion 直达终态。",
          },
        ]
      : [
          {
            q: "Why CSS first?",
            a: "Compositor animations stay silky and light.",
          },
          {
            q: "Reduced motion?",
            a: "Honor system settings with instant end states.",
          },
        ];
  const [open, setOpen] = useState(0);
  return (
    <div
      className="rm-fpm"
      data-craft="faq-plus-morph"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--fpm-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-fpm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-fpm[data-dark="true"],[data-theme="dark"] .rm-fpm{background:#111112;color:#F4F4F5}
        .rm-fpm *{box-sizing:border-box}
        .fpm-card{width:64cqw;background:#FFFFFF;border-radius:3.6cqw;padding:1.4cqw 3.8cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11)}
        .rm-fpm[data-dark="true"] .fpm-card,[data-theme="dark"] .rm-fpm .fpm-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .fpm-row{border-bottom:1px solid rgba(128,128,128,.12)}
        .fpm-row:last-child{border-bottom:0}
        .fpm-q{appearance:none;border:0;background:transparent;color:inherit;width:100%;padding:2.8cqw 0;display:flex;align-items:center;justify-content:space-between;font:inherit;font-size:3cqw;font-weight:620;cursor:pointer;text-align:left}
        .fpm-icon{position:relative;width:2.6cqw;height:2.6cqw;flex:none}
        .fpm-icon::before,.fpm-icon::after{content:"";position:absolute;left:50%;top:50%;width:100%;height:2px;border-radius:99px;background:currentColor;transform:translate(-50%,-50%);transition:transform var(--fpm-ms) var(--settle),opacity 180ms ease}
        .fpm-icon::after{transform:translate(-50%,-50%) rotate(90deg)}
        .fpm-row[data-open="true"] .fpm-icon::after{transform:translate(-50%,-50%) rotate(0deg);opacity:0}
        .fpm-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--fpm-ms) var(--settle)}
        .fpm-row[data-open="true"] .fpm-a{grid-template-rows:1fr}
        .fpm-inner{overflow:hidden}
        .fpm-inner p{margin:0;padding:0 0 2.8cqw;font-size:2.76cqw;line-height:1.55;opacity:.6;transition:opacity var(--fpm-ms) ease}
        @media(prefers-reduced-motion:reduce){.rm-fpm *{transition:none!important}}
      `}</style>
      <div className="fpm-card">
        {items.map((it, i) => (
          <div key={it.q} className="fpm-row" data-open={open === i}>
            <button
              type="button"
              className="fpm-q"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>{it.q}</span>
              <i className="fpm-icon" aria-hidden />
            </button>
            <div className="fpm-a" style={{ transitionDelay: `${i * stg}ms` }}>
              <div className="fpm-inner">
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
