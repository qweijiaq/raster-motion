"use client";
import React, { useState } from "react";

export function CanvasTidySortDemo({
  lang = "zh",
  sceneId = "light",
  duration = 480,
  stagger = 35,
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
    : Math.max(150, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);

  const [tidy, setTidy] = useState(false);

  const cards = [
    {
      n: "01",
      bg: "#FFFFFF",
      ink: "#18181B",
      free: "translate(-16cqw,-8cqw) rotate(-11deg)",
      grid: "translate(-12cqw,-8.2cqw) rotate(0deg)",
    },
    {
      n: "02",
      bg: "#E0311F",
      ink: "#FFFFFF",
      free: "translate(14cqw,-10cqw) rotate(9deg)",
      grid: "translate(12cqw,-8.2cqw) rotate(0deg)",
    },
    {
      n: "03",
      bg: "#18181B",
      ink: "#FFFFFF",
      free: "translate(-12cqw,10cqw) rotate(7deg)",
      grid: "translate(-12cqw,8.2cqw) rotate(0deg)",
    },
    {
      n: "04",
      bg: "#E4E4E7",
      ink: "#18181B",
      free: "translate(16cqw,8cqw) rotate(-8deg)",
      grid: "translate(12cqw,8.2cqw) rotate(0deg)",
    },
  ];

  return (
    <div
      className="rm-cts"
      data-craft="canvas-tidy-sort"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--cts-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-cts{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-cts[data-dark="true"],[data-theme="dark"] .rm-cts{background:#111112;color:#F4F4F5}
        .rm-cts *{box-sizing:border-box}
        .cts-desk{position:relative;width:62cqw;height:38cqw;display:grid;place-items:center}
        .cts-card{position:absolute;width:21cqw;height:14cqw;border-radius:2.2cqw;padding:2.2cqw;display:flex;align-items:flex-end;font-size:2.96cqw;font-weight:660;box-shadow:0 1.8cqw 3.8cqw -1.2cqw rgba(0,0,0,.2);transition:transform var(--cts-ms) var(--settle)}
        .cts-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.8cqw;border-radius:99px;cursor:pointer;transition:transform 140ms var(--settle)}
        .rm-cts[data-dark="true"] .cts-btn,[data-theme="dark"] .rm-cts .cts-btn{background:#F4F4F5;color:#111112}
        .cts-btn:active{transform:scale(.95)}
        @media(prefers-reduced-motion:reduce){.rm-cts *{transition:none!important}}
      `}</style>

      <div className="cts-desk">
        {cards.map((c, i) => (
          <div
            key={c.n}
            className="cts-card"
            style={{
              background: c.bg,
              color: c.ink,
              transform: tidy ? c.grid : c.free,
              transitionDelay: `${i * stg}ms`,
            }}
          >
            {c.n}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="cts-btn"
        onClick={() => setTidy((v) => !v)}
      >
        {tidy
          ? lang === "zh"
            ? "打散画布"
            : "Scatter"
          : lang === "zh"
            ? "整齐排列"
            : "Tidy Grid"}
      </button>
    </div>
  );
}
