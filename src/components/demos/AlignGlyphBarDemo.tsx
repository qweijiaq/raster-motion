"use client";
import React, { useState } from "react";

export function AlignGlyphBarDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
  travel = 16,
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
  const [align, setAlign] = useState<0 | 1 | 2>(0);
  const widths = [100, 72, 86];
  const shifts = [0, 0.5, 1];
  const labels =
    lang === "zh" ? ["左对齐", "居中", "右对齐"] : ["Left", "Center", "Right"];
  return (
    <div
      className="rm-agb"
      data-craft="align-glyph-bar"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--agb-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-agb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-agb[data-dark="true"],[data-theme="dark"] .rm-agb{background:#111112;color:#F4F4F5}
        .rm-agb *{box-sizing:border-box}
        .agb-card{width:56cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:2.2cqw}
        .rm-agb[data-dark="true"] .agb-card,[data-theme="dark"] .rm-agb .agb-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .agb-line{height:2.4cqw;border-radius:99px;background:currentColor;transition:transform var(--agb-ms) var(--settle)}
        .agb-tabs{display:flex;gap:.8cqw;padding:.6cqw;border-radius:99px;background:rgba(128,128,128,.12)}
        .agb-tabs button{appearance:none;min-height:7.35cqw;border:0;background:transparent;color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2.2cqw;border-radius:99px;cursor:pointer}
        .agb-tabs button[aria-pressed="true"]{background:#E0311F;color:#FFFFFF}
        @media(prefers-reduced-motion:reduce){.rm-agb *{transition:none!important}}
      `}</style>
      <div className="agb-card" aria-hidden>
        {widths.map((w, i) => {
          const slack = (100 - w) * shifts[align] * (travel / 16);
          return (
            <i
              key={i}
              className="agb-line"
              style={{
                width: `${w}%`,
                opacity: i === 0 ? 0.88 : 0.25,
                transform: `translateX(${((slack / w) * 100).toFixed(1)}%)`,
              }}
            />
          );
        })}
      </div>
      <div className="agb-tabs">
        {labels.map((l, i) => (
          <button
            key={l}
            type="button"
            aria-pressed={align === i}
            onClick={() => setAlign(i as 0 | 1 | 2)}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}
