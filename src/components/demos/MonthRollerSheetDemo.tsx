"use client";
import React, { useState } from "react";

export function MonthRollerSheetDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  travel = 20,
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
  const months =
    lang === "zh"
      ? ["一月", "二月", "三月", "四月"]
      : ["January", "February", "March", "April"];
  const [m, setM] = useState(1);
  const [dir, setDir] = useState(1);
  const [day, setDay] = useState(14);
  const days = Array.from({ length: 14 }, (_, i) => i + 8);
  const go = (d: number) => {
    setDir(d);
    setM((v) => (v + d + months.length) % months.length);
  };
  return (
    <div
      className="rm-mrs"
      data-craft="month-roller-sheet"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--mrs-ms": `${ms}ms`,
          "--mrs-t": `${travel}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-mrs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-mrs[data-dark="true"],[data-theme="dark"] .rm-mrs{background:#111112;color:#F4F4F5}
        .rm-mrs *{box-sizing:border-box}
        .mrs-card{width:60cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4cqw 4.2cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:2.6cqw;overflow:hidden}
        .rm-mrs[data-dark="true"] .mrs-card,[data-theme="dark"] .rm-mrs .mrs-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .mrs-head{display:flex;align-items:center;justify-content:space-between}
        .mrs-head strong{font-size:3.36cqw;font-weight:660;animation:mrs-in var(--mrs-ms) var(--settle)}
        @keyframes mrs-in{from{opacity:0;transform:translateX(calc(var(--mrs-d,1) * var(--mrs-t)))}to{opacity:1;transform:none}}
        .mrs-nav{display:flex;gap:.8cqw}
        .mrs-nav button{appearance:none;border:0;width:7.4cqw;height:7.4cqw;border-radius:50%;background:rgba(128,128,128,.12);color:inherit;font-size:2.96cqw;cursor:pointer;display:grid;place-items:center}
        .mrs-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:1cqw;animation:mrs-in var(--mrs-ms) var(--settle)}
        .mrs-day{appearance:none;border:0;height:7.5cqw;border-radius:50%;background:transparent;color:inherit;font:inherit;font-size:2.72cqw;font-weight:560;cursor:pointer;transition:background-color 160ms ease,color 160ms ease,transform 140ms ease}
        .mrs-day[aria-pressed="true"]{background:#E0311F;color:#FFFFFF;transform:scale(1.06)}
        @media(prefers-reduced-motion:reduce){.rm-mrs *{animation:none!important;transition:none!important}}
      `}</style>
      <div className="mrs-card">
        <div className="mrs-head">
          <strong key={m} style={{ "--mrs-d": dir } as React.CSSProperties}>
            {months[m]}
          </strong>
          <div className="mrs-nav">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={lang === "zh" ? "上个月" : "Previous month"}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={lang === "zh" ? "下个月" : "Next month"}
            >
              ›
            </button>
          </div>
        </div>
        <div
          key={"g" + m}
          className="mrs-grid"
          style={{ "--mrs-d": dir } as React.CSSProperties}
        >
          {days.map((d) => (
            <button
              key={d}
              type="button"
              className="mrs-day"
              aria-pressed={day === d}
              onClick={() => setDay(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
