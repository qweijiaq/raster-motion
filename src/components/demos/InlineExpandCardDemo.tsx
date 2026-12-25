"use client";
import React, { useState } from "react";

export function InlineExpandCardDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  lift = 8,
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

  const [open, setOpen] = useState(false);

  const rows =
    lang === "zh"
      ? [
          ["曲线", "var(--settle)"],
          ["时长", "360 ms"],
          ["尺寸", "4 : 3 响应式"],
        ]
      : [
          ["Curve", "var(--settle)"],
          ["Duration", "360 ms"],
          ["Ratio", "4 : 3 Responsive"],
        ];

  return (
    <div
      className="rm-iec"
      data-craft="inline-expand-card"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--iec-ms": `${ms}ms`, "--iec-l": `${lift}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-iec{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-iec[data-dark="true"],[data-theme="dark"] .rm-iec{background:#111112;color:#F4F4F5}
        .rm-iec *{box-sizing:border-box}
        .iec-card{width:64cqw;background:#FFFFFF;border-radius:3.4cqw;overflow:hidden;box-shadow:0 1.4cqw 3.2cqw -1.2cqw rgba(0,0,0,.1);transition:transform var(--iec-ms) var(--settle),box-shadow var(--iec-ms) ease}
        .rm-iec[data-dark="true"] .iec-card,[data-theme="dark"] .rm-iec .iec-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .iec-card[data-open="true"]{transform:translateY(calc(var(--iec-l) * -.35));box-shadow:0 2.6cqw 5.2cqw -1.4cqw rgba(0,0,0,.18)}
        .iec-head{appearance:none;border:0;background:transparent;color:inherit;width:100%;padding:3.4cqw 4cqw;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font:inherit;text-align:left}
        .iec-head strong{font-size:3.25cqw;font-weight:640}
        .iec-head span{font-size:2.64cqw;opacity:.5;font-weight:560}
        .iec-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--iec-ms) var(--settle)}
        .iec-card[data-open="true"] .iec-body{grid-template-rows:1fr}
        .iec-inner{overflow:hidden}
        .iec-grid{padding:0 4cqw 3.6cqw;border-top:1px solid rgba(128,128,128,.12);padding-top:2.4cqw;display:grid;grid-template-columns:12cqw 1fr;gap:1.4cqw 2cqw;font-size:2.72cqw}
        .iec-grid dt{opacity:.68;font-weight:520}
        .iec-grid dd{margin:0;font-weight:580;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
        @media(prefers-reduced-motion:reduce){.rm-iec *{transition:none!important}}
      `}</style>

      <div className="iec-card" data-open={open}>
        <button
          type="button"
          className="iec-head"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <strong>{lang === "zh" ? "原地查看规格" : "Inline Spec"}</strong>
          <span>
            {open
              ? lang === "zh"
                ? "收起 ↑"
                : "Hide ↑"
              : lang === "zh"
                ? "展开 ↓"
                : "Inspect ↓"}
          </span>
        </button>

        <div className="iec-body">
          <div className="iec-inner">
            <dl className="iec-grid">
              {rows.map(([k, v]) => (
                <React.Fragment key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </React.Fragment>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
