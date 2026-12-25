"use client";
import React, { useState } from "react";

export function AttachmentRouteChipDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  travel = 18,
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
  const targets =
    lang === "zh" ? ["草稿", "评审", "归档"] : ["Draft", "Review", "Archive"];
  const [idx, setIdx] = useState(1);
  return (
    <div
      className="rm-arc"
      data-craft="attachment-route-chip"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--arc-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-arc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-arc[data-dark="true"],[data-theme="dark"] .rm-arc{background:#111112;color:#F4F4F5}
        .rm-arc *{box-sizing:border-box}
        .arc-pill{padding:1.4cqw 2.8cqw;border-radius:99px;background:#E0311F;color:#FFFFFF;font-size:2.76cqw;font-weight:620;transition:transform var(--arc-ms) var(--settle)}
        .arc-row{display:flex;gap:1.8cqw;width:54cqw}
        .arc-box{appearance:none;border:1px solid rgba(128,128,128,.16);flex:1;padding:2.6cqw 0;border-radius:2.4cqw;background:#FFFFFF;color:inherit;font:inherit;font-size:2.76cqw;font-weight:580;cursor:pointer;transition:border-color 180ms ease,transform 160ms ease}
        .rm-arc[data-dark="true"] .arc-box,[data-theme="dark"] .rm-arc .arc-box{background:#1E1E20}
        .arc-box[aria-pressed="true"]{border-color:#E0311F;transform:translateY(-.6cqw);font-weight:660}
        @media(prefers-reduced-motion:reduce){.rm-arc *{transition:none!important}}
      `}</style>
      <div
        className="arc-pill"
        style={{
          transform: `translateX(${((idx - 1) * travel).toFixed(1)}cqw)`,
        }}
      >
        spec.pdf
      </div>
      <div className="arc-row">
        {targets.map((t, i) => (
          <button
            key={t}
            type="button"
            className="arc-box"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
