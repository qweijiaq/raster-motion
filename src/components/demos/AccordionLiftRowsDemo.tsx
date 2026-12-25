"use client";
import React, { useState } from "react";

export function AccordionLiftRowsDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  stagger = 45,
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
  const rows =
    lang === "zh"
      ? [
          { t: "高度先行", d: "外框先撑开空间，正文再轻抬淡入。" },
          { t: "邻行让位", d: "切换时下方条目平滑滑动无闪烁。" },
        ]
      : [
          { t: "Height first", d: "Container opens space before copy rises." },
          {
            t: "Calm neighbors",
            d: "Adjacent rows glide down without flicker.",
          },
        ];
  const [open, setOpen] = useState(0);
  return (
    <div
      className="rm-alr"
      data-craft="accordion-lift-rows"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--alr-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-alr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-alr[data-dark="true"],[data-theme="dark"] .rm-alr{background:#111112;color:#F4F4F5}
        .rm-alr *{box-sizing:border-box}
        .alr-card{width:62cqw;background:#FFFFFF;border-radius:3.6cqw;padding:1.2cqw 3.8cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11)}
        .rm-alr[data-dark="true"] .alr-card,[data-theme="dark"] .rm-alr .alr-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .alr-row{border-bottom:1px solid rgba(128,128,128,.12)}
        .alr-row:last-child{border-bottom:0}
        .alr-q{appearance:none;border:0;background:transparent;color:inherit;width:100%;padding:2.8cqw 0;font:inherit;font-size:3.09cqw;font-weight:620;text-align:left;cursor:pointer;display:flex;justify-content:space-between}
        .alr-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--alr-ms) var(--settle)}
        .alr-row[data-o="true"] .alr-a{grid-template-rows:1fr}
        .alr-inner{overflow:hidden}
        .alr-inner p{margin:0;padding-bottom:2.8cqw;font-size:2.76cqw;opacity:0;transform:translateY(6px);transition:opacity var(--alr-ms) ease,transform var(--alr-ms) var(--settle)}
        .alr-row[data-o="true"] .alr-inner p{opacity:.62;transform:none;transition-delay:${stg}ms}
        @media(prefers-reduced-motion:reduce){.rm-alr *{transition:none!important}}
      `}</style>
      <div className="alr-card">
        {rows.map((r, i) => (
          <div key={r.t} className="alr-row" data-o={open === i}>
            <button
              type="button"
              className="alr-q"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>{r.t}</span>
              <span>{open === i ? "−" : "+"}</span>
            </button>
            <div className="alr-a">
              <div className="alr-inner">
                <p>{r.d}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
