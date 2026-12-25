"use client";
import React, { useState } from "react";

export function YearShelfExpandDemo({
  lang = "zh",
  sceneId = "light",
  duration = 400,
  spread = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  spread?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const years = [
    {
      y: "2024",
      bg: "#E4E4E7",
      ink: "#18181B",
      note: lang === "zh" ? "18 项研究" : "18 studies",
    },
    {
      y: "2025",
      bg: "#18181B",
      ink: "#FFFFFF",
      note: lang === "zh" ? "32 项研究" : "32 studies",
    },
    {
      y: "2026",
      bg: "#E0311F",
      ink: "#FFFFFF",
      note: lang === "zh" ? "91 项典藏" : "91 studies",
    },
  ];
  const [active, setActive] = useState(2);
  return (
    <div
      className="rm-yse"
      data-craft="year-shelf-expand"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--yse-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-yse{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-yse[data-dark="true"],[data-theme="dark"] .rm-yse{background:#111112;color:#F4F4F5}
        .rm-yse *{box-sizing:border-box}
        .yse-shelf{display:flex;gap:1.8cqw;width:62cqw;height:36cqw;align-items:stretch}
        .yse-spine{appearance:none;border:0;border-radius:2.6cqw;padding:3cqw;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;cursor:pointer;overflow:hidden;box-shadow:0 2cqw 4cqw -1.4cqw rgba(0,0,0,.18);transition:flex var(--yse-ms) var(--settle),opacity 200ms ease}
        .yse-spine strong{font-size:3.36cqw;font-weight:700;letter-spacing:-.02em}
        .yse-spine span{font-size:2.64cqw;opacity:.75;white-space:nowrap;transition:opacity 200ms ease}
        .yse-spine[aria-pressed="false"] span{opacity:0}
        @media(prefers-reduced-motion:reduce){.rm-yse *{transition:none!important}}
      `}</style>
      <div className="yse-shelf">
        {years.map((item, i) => (
          <button
            key={item.y}
            type="button"
            className="yse-spine"
            aria-pressed={active === i}
            style={{
              background: item.bg,
              color: item.ink,
              flex: active === i ? spread / 6 : 1,
            }}
            onClick={() => setActive(i)}
          >
            <strong>{item.y}</strong>
            <span>{item.note}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
