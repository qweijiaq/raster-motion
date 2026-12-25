"use client";
import React, { useState } from "react";

const DAYS_ZH = ["一", "二", "三", "四", "五", "六", "日"];
const DAYS_EN = ["M", "T", "W", "T", "F", "S", "S"];
const SERIES = [
  [42, 68, 54, 92, 76, 38, 60],
  [74, 48, 86, 62, 44, 80, 52],
];

export function MetricBarsDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
  stagger = 28,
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

  const [week, setWeek] = useState(0);
  const [active, setActive] = useState(3);
  const data = SERIES[week];
  const days = lang === "zh" ? DAYS_ZH : DAYS_EN;

  return (
    <div
      className="rm-mb2"
      data-craft="metric-bars"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--mb2-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-mb2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-mb2[data-dark="true"],[data-theme="dark"] .rm-mb2{background:#111112;color:#F4F4F5}
        .rm-mb2 *{box-sizing:border-box}
        .mb2-card{width:68cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.4cqw 4.8cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;gap:3.2cqw}
        .rm-mb2[data-dark="true"] .mb2-card,[data-theme="dark"] .rm-mb2 .mb2-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .mb2-head{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        .mb2-stat strong{font-size:4.4cqw;font-weight:680;letter-spacing:-.025em;line-height:1}
        .mb2-stat span{display:block;margin-top:.5cqw;font-size:2.56cqw;opacity:.68;font-weight:520}
        .mb2-seg{display:flex;gap:.5cqw;padding:.5cqw;border-radius:99px;background:rgba(128,128,128,.1)}
        .mb2-seg button{appearance:none;min-height:7.35cqw;border:0;background:transparent;color:inherit;font:inherit;font-size:2.6cqw;font-weight:580;padding:1.48cqw 1.8cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease}
        .mb2-seg button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-mb2[data-dark="true"] .mb2-seg button[aria-pressed="true"],[data-theme="dark"] .rm-mb2 .mb2-seg button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        .mb2-chart{height:24cqw;display:flex;align-items:flex-end;justify-content:space-between;gap:2cqw;padding-top:1cqw}
        .mb2-col{appearance:none;border:0;background:transparent;color:inherit;font:inherit;flex:1;height:100%;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:1.2cqw;cursor:pointer}
        .mb2-track{position:relative;width:100%;max-width:4.6cqw;flex:1;border-radius:99px;background:rgba(128,128,128,.09);overflow:hidden;display:flex;align-items:flex-end}
        .mb2-fill{width:100%;border-radius:99px;background:#18181B;opacity:.75;transition:height var(--mb2-ms) var(--settle),background-color 180ms ease,opacity 180ms ease}
        .rm-mb2[data-dark="true"] .mb2-fill,[data-theme="dark"] .rm-mb2 .mb2-fill{background:#F4F4F5}
        .mb2-col[aria-pressed="true"] .mb2-fill{background:#E0311F;opacity:1}
        .mb2-col span{font-size:2.52cqw;opacity:.68;font-weight:560}
        .mb2-col[aria-pressed="true"] span{color:#E0311F;opacity:1}
        @media(prefers-reduced-motion:reduce){.rm-mb2 *{transition:none!important}}
      `}</style>

      <div className="mb2-card">
        <div className="mb2-head">
          <div className="mb2-stat" aria-live="polite">
            <strong>{data[active]} min</strong>
            <span>
              {lang === "zh"
                ? `周${days[active]} 阅读时长`
                : `${days[active]} reading time`}
            </span>
          </div>

          <div className="mb2-seg">
            {(lang === "zh" ? ["本周", "上周"] : ["This wk", "Last wk"]).map(
              (lbl, i) => (
                <button
                  key={lbl}
                  type="button"
                  aria-pressed={week === i}
                  onClick={() => setWeek(i)}
                >
                  {lbl}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="mb2-chart">
          {data.map((val, i) => (
            <button
              key={i}
              type="button"
              className="mb2-col"
              aria-pressed={active === i}
              aria-label={`${days[i]} ${val} min`}
              onPointerEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <div className="mb2-track">
                <span
                  className="mb2-fill"
                  style={{
                    height: `${val}%`,
                    transitionDelay: `${i * stg}ms`,
                  }}
                />
              </div>
              <span>{days[i]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
