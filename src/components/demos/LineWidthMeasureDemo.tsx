"use client";
import React, { useState } from "react";

export function LineWidthMeasureDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  width = 58,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  width?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const presets = [
    { label: lang === "zh" ? "窄栏" : "Narrow", w: 40 },
    { label: lang === "zh" ? "舒适" : "Optimal", w: width },
    { label: lang === "zh" ? "宽幅" : "Wide", w: 74 },
  ];
  const [idx, setIdx] = useState(1);

  return (
    <div
      className="rm-lwm"
      data-craft="line-width-measure"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-lwm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-lwm[data-dark="true"],[data-theme="dark"] .rm-lwm{background:#111112;color:#F4F4F5}
        .rm-lwm *{box-sizing:border-box}
        .lwm-card{background:#FFFFFF;border-radius:3.2cqw;padding:3.8cqw 4.2cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);transition:width ${ms}ms var(--settle)}
        .rm-lwm[data-dark="true"] .lwm-card,[data-theme="dark"] .rm-lwm .lwm-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .lwm-card p{margin:0;font-size:2.88cqw;line-height:1.68;opacity:.75}
        .lwm-card mark{background:rgba(224,49,31,.14);color:#E0311F;border-radius:.6cqw;padding:0 .5cqw;font-weight:600}
        .lwm-tabs{display:flex;gap:.8cqw;padding:.6cqw;border-radius:99px;background:rgba(128,128,128,.1)}
        .lwm-tabs button{appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2.1cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease}
        .lwm-tabs button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-lwm[data-dark="true"] .lwm-tabs button[aria-pressed="true"],[data-theme="dark"] .rm-lwm .lwm-tabs button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-lwm *{transition:none!important}}
      `}</style>

      <div className="lwm-card" style={{ width: `${presets[idx].w}cqw` }}>
        <p>
          {lang === "zh" ? (
            <>
              调整阅读栏宽时，眼睛需要一个稳定的锚点。保持
              <mark>这一句高亮行</mark>始终居中可见，排版变化就不会打断思绪。
            </>
          ) : (
            <>
              Changing line measure should never lose your place. Keep{" "}
              <mark>this anchor line</mark> calm and legible as the column
              breathes.
            </>
          )}
        </p>
      </div>

      <div className="lwm-tabs">
        {presets.map((p, i) => (
          <button
            key={p.label}
            type="button"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
