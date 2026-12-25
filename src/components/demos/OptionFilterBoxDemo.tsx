"use client";
import React, { useState } from "react";

export function OptionFilterBoxDemo({
  lang = "zh",
  sceneId = "light",
  duration = 300,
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
          { t: "基线网格", tag: "type" },
          { t: "弹性曲线", tag: "motion" },
          { t: "等宽数字", tag: "type" },
          { t: "阻尼回弹", tag: "motion" },
        ]
      : [
          { t: "Baseline grid", tag: "type" },
          { t: "Spring curves", tag: "motion" },
          { t: "Tabular numerals", tag: "type" },
          { t: "Damped recoil", tag: "motion" },
        ];

  const [filter, setFilter] = useState<"all" | "type" | "motion">("all");
  const count = items.filter(
    (it) => filter === "all" || it.tag === filter,
  ).length;

  return (
    <div
      className="rm-ofb"
      data-craft="option-filter-box"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--ofb-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-ofb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ofb[data-dark="true"],[data-theme="dark"] .rm-ofb{background:#111112;color:#F4F4F5}
        .rm-ofb *{box-sizing:border-box}
        .ofb-card{width:62cqw;background:#FFFFFF;border-radius:3.6cqw;padding:3.8cqw 4cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;gap:2.4cqw}
        .rm-ofb[data-dark="true"] .ofb-card,[data-theme="dark"] .rm-ofb .ofb-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .ofb-head{display:flex;align-items:center;justify-content:space-between;gap:1.5cqw}
        .ofb-tabs{display:flex;gap:.8cqw}
        .ofb-tabs button{appearance:none;min-height:7.35cqw;border:0;background:rgba(128,128,128,.1);color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 1.9cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease}
        .ofb-tabs button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-ofb[data-dark="true"] .ofb-tabs button[aria-pressed="true"],[data-theme="dark"] .rm-ofb .ofb-tabs button[aria-pressed="true"]{background:#E0311F;color:#FFFFFF}
        .ofb-count{font-size:2.64cqw;opacity:.68;font-weight:600}
        .ofb-list{display:flex;flex-direction:column}
        .ofb-row{display:grid;grid-template-rows:1fr;transition:grid-template-rows var(--ofb-ms) var(--settle),opacity calc(var(--ofb-ms) * .75) ease}
        .ofb-row[data-hide="true"]{grid-template-rows:0fr;opacity:0}
        .ofb-inner{overflow:hidden}
        .ofb-item{height:7.6cqw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(128,128,128,.1);font-size:2.92cqw;font-weight:560}
        .ofb-row:last-child .ofb-item{border-bottom:0}
        .ofb-tag{font-size:2.44cqw;opacity:.45;letter-spacing:.08em;text-transform:uppercase}
        @media(prefers-reduced-motion:reduce){.rm-ofb *{transition:none!important}}
      `}</style>

      <div className="ofb-card">
        <div className="ofb-head">
          <div className="ofb-tabs">
            {(
              [
                ["all", lang === "zh" ? "全部" : "All"],
                ["type", lang === "zh" ? "排版" : "Type"],
                ["motion", lang === "zh" ? "动效" : "Motion"],
              ] as const
            ).map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
              >
                {lbl}
              </button>
            ))}
          </div>
          <span className="ofb-count" aria-live="polite">
            {count}
          </span>
        </div>

        <div className="ofb-list">
          {items.map((it, i) => {
            const hide = filter !== "all" && it.tag !== filter;
            return (
              <div
                key={it.t}
                className="ofb-row"
                data-hide={hide}
                style={{ transitionDelay: hide ? "0ms" : `${i * stg}ms` }}
              >
                <div className="ofb-inner">
                  <div className="ofb-item">
                    <span>{it.t}</span>
                    <span className="ofb-tag">{it.tag}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
