"use client";
import React, { useState } from "react";

const DAYS = [
  { d: "M", zh: "周一", n: 2 },
  { d: "T", zh: "周二", n: 4 },
  { d: "W", zh: "周三", n: 6 },
  { d: "T", zh: "周四", n: 2 },
  { d: "F", zh: "周五", n: 5 },
  { d: "S", zh: "周六", n: 7 },
  { d: "S", zh: "周日", n: 4 },
];

export function WeekRecapCardDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [open, setOpen] = useState(true);
  const [pick, setPick] = useState(5);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const total = DAYS.reduce((s, x) => s + x.n, 0);
  const avg = total / DAYS.length;
  const max = Math.max(...DAYS.map((x) => x.n));

  return (
    <div
      className="rm-wrc"
      data-craft="week-recap-card"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={open ? 1 : 0}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-wrc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-wrc,.rm-wrc[data-dark='true']){background:#111113;color:#F4F4F5}
        .wrc-card{width:68cqw;padding:3.6cqw 4cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:2.4cqw}
        :is([data-theme='dark'] .rm-wrc,.rm-wrc[data-dark='true']) .wrc-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .wrc-head{display:flex;justify-content:space-between;align-items:baseline}
        .wrc-head b{font:700 5.4cqw/1 ui-monospace,monospace;letter-spacing:-.04em}
        .wrc-head span{font-size:1.85cqw;color:#71717A}
        .wrc-chart{position:relative;height:18cqw;display:grid;grid-template-columns:repeat(7,1fr);gap:1.8cqw;align-items:end;padding-top:2cqw}
        .wrc-avg{position:absolute;left:0;right:0;border-top:1px dashed rgba(224,49,31,.55);pointer-events:none;transition:opacity var(--ms) ease}
        .wrc-bar{appearance:none;border:0;background:transparent;padding:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:.8cqw;cursor:pointer}
        .wrc-col{width:100%;height:14cqw;border-radius:.8cqw;background:currentColor;opacity:.22;transform-origin:50% 100%;transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease,background var(--ms) ease}
        .wrc-bar[aria-pressed='true'] .wrc-col{background:#E0311F;opacity:1}
        .wrc-bar small{font:650 1.4cqw ui-monospace,monospace;color:#71717A}
        .wrc-bar[aria-pressed='true'] small{color:#E0311F}
        .wrc-foot{display:flex;justify-content:space-between;font-size:1.65cqw;color:#71717A;padding-top:1.2cqw;border-top:1px solid rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-wrc,.rm-wrc[data-dark='true']) .wrc-foot{border-color:rgba(255,255,255,.09)}
        .wrc-foot strong{color:inherit}
        .wrc-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 3cqw;border-radius:99px;font-size:1.85cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease}
        :is([data-theme='dark'] .rm-wrc,.rm-wrc[data-dark='true']) .wrc-btn{background:#F4F4F5;color:#111113}
        .wrc-btn:active{transform:scale(.95)}
      `}</style>

      <div className="wrc-card">
        <div className="wrc-head">
          <b>{open ? DAYS[pick].n : total}</b>
          <span>
            {open
              ? lang === "zh"
                ? `${DAYS[pick].zh} · 占本周 ${Math.round((DAYS[pick].n / total) * 100)}%`
                : `Day ${pick + 1}`
              : lang === "zh"
                ? "本周累计笔记"
                : "Notes this week"}
          </span>
        </div>

        <div className="wrc-chart">
          <i
            className="wrc-avg"
            style={{
              bottom: `${2.2 + (avg / max) * 12}cqw`,
              opacity: open ? 1 : 0,
            }}
            aria-hidden
          />
          {DAYS.map((x, i) => (
            <button
              key={i}
              type="button"
              className="wrc-bar"
              aria-pressed={open && i === pick}
              onClick={() => {
                setOpen(true);
                setPick(i);
              }}
            >
              <i
                className="wrc-col"
                style={{
                  transform: `scaleY(${open ? x.n / max : 0.16})`,
                  transitionDelay: ms ? `${i * 18}ms` : "0ms",
                }}
              />
              <small>{x.d}</small>
            </button>
          ))}
        </div>

        <div className="wrc-foot">
          <span>{lang === "zh" ? "日均产出" : "Daily avg"}</span>
          <strong>{avg.toFixed(1)} {lang === "zh" ? "篇 / 天" : "/ day"}</strong>
        </div>
      </div>

      <button type="button" className="wrc-btn" onClick={() => setOpen((v) => !v)}>
        {open
          ? lang === "zh"
            ? "收起为总数"
            : "Show total"
          : lang === "zh"
            ? "展开七日分布"
            : "Expand week"}
      </button>
    </div>
  );
}
