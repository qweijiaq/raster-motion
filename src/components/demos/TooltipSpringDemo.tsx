"use client";
import React, { useState } from "react";

export function TooltipSpringDemo({
  lang = "zh",
  sceneId = "light",
  duration = 280,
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

  const tips =
    lang === "zh"
      ? [
          { icon: "◎", label: "对齐基线" },
          { icon: "⌘", label: "快捷搜索" },
          { icon: "↗", label: "导出代码" },
        ]
      : [
          { icon: "◎", label: "Baseline" },
          { icon: "⌘", label: "Quick find" },
          { icon: "↗", label: "Export" },
        ];

  const [active, setActive] = useState(1);

  return (
    <div
      className="rm-tsp"
      data-craft="tooltip-spring"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--tsp-ms": `${ms}ms`,
          "--tsp-rise": `${rise}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-tsp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-tsp[data-dark="true"],[data-theme="dark"] .rm-tsp{background:#111112;color:#F4F4F5}
        .rm-tsp *{box-sizing:border-box}
        .tsp-wrap{position:relative;display:flex;flex-direction:column;align-items:center;gap:2.6cqw}
        .tsp-tip{position:relative;width:42cqw;height:7.6cqw}
        .tsp-bubble{position:absolute;top:0;left:0;width:14cqw;height:7.6cqw;display:grid;place-items:center;transition:transform var(--tsp-ms) var(--settle)}
        .tsp-pill{padding:1.3cqw 2.4cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font-size:2.68cqw;font-weight:580;white-space:nowrap;box-shadow:0 1.4cqw 3cqw -0.8cqw rgba(0,0,0,.28);animation:tsp-pop var(--tsp-ms) cubic-bezier(.34,1.35,.64,1)}
        .rm-tsp[data-dark="true"] .tsp-pill,[data-theme="dark"] .rm-tsp .tsp-pill{background:#F4F4F5;color:#111112}
        @keyframes tsp-pop{from{transform:translateY(var(--tsp-rise)) scale(.9)}to{transform:none}}
        .tsp-dock{display:flex;width:42cqw;background:#FFFFFF;border-radius:99px;padding:1.2cqw;box-shadow:0 2cqw 4.2cqw -1.4cqw rgba(0,0,0,.11)}
        .rm-tsp[data-dark="true"] .tsp-dock,[data-theme="dark"] .rm-tsp .tsp-dock{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .tsp-btn{appearance:none;border:0;flex:1;height:10.4cqw;border-radius:99px;background:transparent;color:inherit;font-size:4.2cqw;cursor:pointer;display:grid;place-items:center;transition:background-color 160ms ease,color 160ms ease,transform 140ms ease}
        .tsp-btn[aria-pressed="true"]{background:rgba(128,128,128,.12);color:#E0311F}
        .tsp-btn:active{transform:scale(.92)}
        @media(prefers-reduced-motion:reduce){.rm-tsp *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="tsp-wrap">
        <div className="tsp-tip" aria-live="polite">
          <div
            className="tsp-bubble"
            style={{ transform: `translateX(${(active * 14).toFixed(1)}cqw)` }}
          >
            <span key={active} className="tsp-pill">
              {tips[active].label}
            </span>
          </div>
        </div>

        <div className="tsp-dock">
          {tips.map((t, i) => (
            <button
              key={t.label}
              type="button"
              className="tsp-btn"
              aria-pressed={active === i}
              aria-label={t.label}
              onPointerEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              {t.icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
