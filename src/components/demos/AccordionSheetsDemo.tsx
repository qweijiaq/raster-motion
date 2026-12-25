"use client";
import React, { useState } from "react";

export function AccordionSheetsDemo({
  lang = "zh",
  sceneId = "paper",
  duration = 360,
  lift = 6,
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
    : Math.max(140, Math.round(duration / speedScale));

  const items =
    lang === "zh"
      ? [
          { n: "01", t: "弹性物理", d: "用阻尼曲线替代生硬的线性位移。" },
          { n: "02", t: "空间层次", d: "展开项轻抬浮起，相邻纸片柔和退让。" },
          { n: "03", t: "减少动效", d: "尊重系统偏好，随时可直达终态。" },
        ]
      : [
          {
            n: "01",
            t: "Spring physics",
            d: "Damped curves replace rigid linear motion.",
          },
          {
            n: "02",
            t: "Spatial depth",
            d: "The active sheet lifts while siblings settle.",
          },
          {
            n: "03",
            t: "Reduced motion",
            d: "Honors system settings with instant states.",
          },
        ];

  const [open, setOpen] = useState(0);

  return (
    <div
      className="rm-as"
      data-craft="accordion-sheets"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--as-ms": `${ms}ms`,
          "--as-lift": `${lift}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-as{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-as[data-dark="true"],[data-theme="dark"] .rm-as{background:#111112;color:#F4F4F5}
        .rm-as *{box-sizing:border-box}
        .as-list{width:68cqw;display:flex;flex-direction:column;gap:1.6cqw}
        .as-sheet{background:#FFFFFF;border-radius:2.6cqw;overflow:hidden;box-shadow:0 .8cqw 2cqw -0.8cqw rgba(0,0,0,.08);transition:transform var(--as-ms) var(--settle),box-shadow var(--as-ms) ease,border-color var(--as-ms) ease}
        .rm-as[data-dark="true"] .as-sheet,[data-theme="dark"] .rm-as .as-sheet{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 1cqw 2.4cqw -0.8cqw rgba(0,0,0,.5)}
        .as-sheet[data-open="true"]{transform:scale(1.015) translateY(calc(var(--as-lift) * -.15));box-shadow:0 2.2cqw 4.4cqw -1.4cqw rgba(0,0,0,.15),0 .4cqw 1cqw rgba(0,0,0,.05)}
        .as-head{appearance:none;border:0;background:transparent;color:inherit;width:100%;padding:2.8cqw 3.4cqw;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font:inherit;text-align:left}
        .as-title{display:flex;align-items:baseline;gap:2cqw;font-size:3.21cqw;font-weight:620}
        .as-title span{font-size:2.64cqw;opacity:.42;font-weight:560}
        .as-sheet[data-open="true"] .as-title span{color:#E0311F;opacity:1}
        .as-plus{position:relative;width:2.6cqw;height:2.6cqw;flex:none}
        .as-plus::before,.as-plus::after{content:"";position:absolute;left:50%;top:50%;width:100%;height:.36cqw;border-radius:99px;background:currentColor;transform:translate(-50%,-50%);transition:transform var(--as-ms) var(--settle),opacity 180ms ease}
        .as-plus::after{transform:translate(-50%,-50%) rotate(90deg)}
        .as-sheet[data-open="true"] .as-plus::after{transform:translate(-50%,-50%) rotate(0deg);opacity:0}
        .as-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--as-ms) var(--settle)}
        .as-sheet[data-open="true"] .as-body{grid-template-rows:1fr}
        .as-inner{overflow:hidden}
        .as-inner p{margin:0;padding:0 3.4cqw 3cqw 7.4cqw;font-size:2.84cqw;line-height:1.55;opacity:.64}
        @media(prefers-reduced-motion:reduce){.rm-as *{transition:none!important}}
      `}</style>

      <div className="as-list">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={it.n} className="as-sheet" data-open={isOpen}>
              <button
                type="button"
                className="as-head"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="as-title">
                  <span>{it.n}</span>
                  {it.t}
                </span>
                <i className="as-plus" aria-hidden />
              </button>
              <div className="as-body">
                <div className="as-inner">
                  <p>{it.d}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
