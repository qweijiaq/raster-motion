"use client";
import React, { useState } from "react";

export function PosterReelStripDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
  tilt = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  tilt?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const pages = [
    { n: "01", bg: "#FFFFFF", ink: "#18181B", dot: "#E0311F" },
    { n: "02", bg: "#18181B", ink: "#FFFFFF", dot: "#E0311F" },
    { n: "03", bg: "#E0311F", ink: "#FFFFFF", dot: "#FFFFFF" },
    { n: "04", bg: "#FAFAFA", ink: "#18181B", dot: "#18181B" },
  ];

  const [active, setActive] = useState(1);

  return (
    <div
      className="rm-prs"
      data-craft="poster-reel-strip"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--prs-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-prs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:4cqw;overflow:hidden;position:relative;perspective:900px;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-prs[data-dark="true"],[data-theme="dark"] .rm-prs{background:#111112;color:#F4F4F5}
        .rm-prs *{box-sizing:border-box}
        .prs-row{display:flex;align-items:center;justify-content:center;gap:2.2cqw}
        .prs-card{appearance:none;border:1px solid rgba(0,0,0,.07);width:17cqw;height:26cqw;border-radius:2.2cqw;padding:2.2cqw;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;cursor:pointer;box-shadow:0 2cqw 4cqw -1.4cqw rgba(0,0,0,.18);transition:transform var(--prs-ms) var(--settle),opacity var(--prs-ms) ease}
        .prs-card strong{font-size:2.64cqw;font-weight:660;letter-spacing:.1em}
        .prs-dot{width:4.4cqw;height:4.4cqw;border-radius:50%}
        .prs-cap{font-size:2.76cqw;opacity:.7;font-weight:560}
        @media(prefers-reduced-motion:reduce){.rm-prs *{transition:none!important}}
      `}</style>

      <div className="prs-row">
        {pages.map((p, i) => {
          const d = i - active;
          const rotY = d === 0 ? 0 : d < 0 ? tilt : -tilt;
          return (
            <button
              key={p.n}
              type="button"
              className="prs-card"
              aria-pressed={active === i}
              style={{
                background: p.bg,
                color: p.ink,
                opacity: d === 0 ? 1 : 0.62,
                transform: `translateY(${d === 0 ? -1.8 : 0.8}cqw) scale(${d === 0 ? 1.14 : 0.9}) rotateY(${rotY}deg)`,
              }}
              onClick={() => setActive(i)}
            >
              <strong>{p.n}</strong>
              <i
                className="prs-dot"
                style={{ background: p.dot }}
                aria-hidden
              />
            </button>
          );
        })}
      </div>

      <span className="prs-cap" aria-live="polite">
        {lang === "zh"
          ? `第 ${pages[active].n} 页 · 点击切换居中`
          : `Spread ${pages[active].n}`}
      </span>
    </div>
  );
}
