"use client";
import React, { useState } from "react";

export function BindVolumesStackDemo({
  lang = "zh",
  sceneId = "light",
  duration = 460,
  gap = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  gap?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));
  const [bound, setBound] = useState(false);
  const vols = [
    { bg: "#18181B", ink: "#FFFFFF", n: "I" },
    { bg: "#E0311F", ink: "#FFFFFF", n: "II" },
    { bg: "#FFFFFF", ink: "#18181B", n: "III" },
  ];
  return (
    <div
      className="rm-bvs"
      data-craft="bind-volumes-stack"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--bvs-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-bvs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-bvs[data-dark="true"],[data-theme="dark"] .rm-bvs{background:#111112;color:#F4F4F5}
        .rm-bvs *{box-sizing:border-box}
        .bvs-row{display:flex;align-items:center;transition:gap var(--bvs-ms) var(--settle)}
        .bvs-vol{width:14cqw;height:28cqw;border-radius:1.8cqw;display:flex;align-items:center;justify-content:center;font-size:3.8cqw;font-weight:700;border:1px solid rgba(0,0,0,.07);box-shadow:0 2cqw 4cqw -1.4cqw rgba(0,0,0,.18);transition:border-radius var(--bvs-ms) ease}
        .bvs-row[data-b="true"] .bvs-vol{border-radius:.4cqw}
        .bvs-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.6cqw;border-radius:99px;cursor:pointer}
        .rm-bvs[data-dark="true"] .bvs-btn,[data-theme="dark"] .rm-bvs .bvs-btn{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-bvs *{transition:none!important}}
      `}</style>
      <div
        className="bvs-row"
        data-b={bound}
        style={{ gap: bound ? "0px" : `${gap * 0.25}cqw` }}
      >
        {vols.map((v) => (
          <div
            key={v.n}
            className="bvs-vol"
            style={{ background: v.bg, color: v.ink }}
          >
            {v.n}
          </div>
        ))}
      </div>
      <button
        type="button"
        className="bvs-btn"
        onClick={() => setBound((v) => !v)}
      >
        {bound
          ? lang === "zh"
            ? "拆分为单册"
            : "Split Folios"
          : lang === "zh"
            ? "合并装订"
            : "Bind Volume"}
      </button>
    </div>
  );
}
