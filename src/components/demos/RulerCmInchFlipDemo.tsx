"use client";
import React, { useState } from "react";
export function RulerCmInchFlipDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 340,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  ticks?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [metric, setMetric] = useState(true);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const count = metric ? 11 : 9;
  return (
    <div
      className="rm-rcf"
      data-craft="ruler-cm-inch-flip"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-rcf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-rcf,.rm-rcf[data-dark='true']){background:#111112;color:#F4F4F5}.rcf-body{width:60cqw;height:14cqw;border-radius:1.4cqw;background:#fff;border:1px solid rgba(24,24,27,.16);padding:2cqw 4cqw 0;display:flex;flex-direction:column;justify-content:space-between}.rcf-unit{font:700 2cqw ui-monospace,monospace;color:#E0311F}.rcf-ticks{display:flex;justify-content:space-between;align-items:flex-end}.rcf-ticks i{width:1.5px;background:#18181B;transition:height var(--ms) cubic-bezier(.22,1,.36,1)}.rcf-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.1cqw 3.2cqw;border-radius:99px;font-size:2.1cqw;font-weight:620;cursor:pointer}"
        }
      </style>
      <div className="rcf-body">
        <span className="rcf-unit">{metric ? "CM · 10.0" : "IN · 3.94"}</span>
        <div className="rcf-ticks">
          {Array.from({ length: count }, (_, i) => (
            <i key={i} style={{ height: i % 2 === 0 ? "6.5cqw" : "3.8cqw" }} />
          ))}
        </div>
      </div>
      <button
        type="button"
        className="rcf-btn"
        onClick={() => setMetric((m) => !m)}
      >
        {lang === "zh"
          ? metric
            ? "切换英寸 (in)"
            : "切换厘米 (cm)"
          : metric
            ? "Switch to in"
            : "Switch to cm"}
      </button>
    </div>
  );
}
