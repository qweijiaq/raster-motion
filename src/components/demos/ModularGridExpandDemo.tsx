"use client";
import React, { useState } from "react";

export function ModularGridExpandDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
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
  const [idx, setIdx] = useState(1);
  const cols = [
    { n: "01", bg: "#FFFFFF", ink: "#18181B" },
    { n: "02", bg: "#18181B", ink: "#FFFFFF" },
    { n: "03", bg: "#E0311F", ink: "#FFFFFF" },
  ];
  return (
    <div
      className="rm-mge"
      data-craft="modular-grid-expand"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--mge-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-mge{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-mge[data-dark="true"],[data-theme="dark"] .rm-mge{background:#111112;color:#F4F4F5}
        .rm-mge *{box-sizing:border-box}
        .mge-row{display:flex;gap:1.8cqw;width:64cqw;height:36cqw}
        .mge-col{appearance:none;border-radius:2.8cqw;padding:3cqw;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;cursor:pointer;box-shadow:0 2cqw 4cqw -1.4cqw rgba(0,0,0,.16);transition:flex var(--mge-ms) var(--settle)}
        .mge-col strong{font-size:3.36cqw;font-weight:700}
        @media(prefers-reduced-motion:reduce){.rm-mge *{transition:none!important}}
      `}</style>
      <div className="mge-row">
        {cols.map((c, i) => (
          <button
            key={c.n}
            type="button"
            className="mge-col"
            aria-pressed={idx === i}
            style={{
              background: c.bg,
              color: c.ink,
              flex: idx === i ? spread / 8 : 1,
            }}
            onClick={() => setIdx(i)}
          >
            <strong>{c.n}</strong>
            <span
              style={{
                opacity: idx === i ? 0.72 : 0,
                fontSize: "2cqw",
                transition: "opacity 200ms ease",
              }}
            >
              {lang === "zh" ? "聚焦栏位" : "Focused"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
