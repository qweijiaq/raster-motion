"use client";
import React, { useState } from "react";
export function PricingCycleFlipDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  depth = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  depth?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [year, set] = useState(false);
  const price = year ? 20 : 25;
  return (
    <div
      data-craft="pricing-cycle-flip"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.billing{text-align:center}.billnum{display:flex;justify-content:center;align-items:baseline;gap:1.5cqw;margin:6cqw auto 2cqw;perspective:80cqw;overflow:hidden}.billnum b{font-size:13cqw;letter-spacing:-.065em;font-weight:620;animation:billroll var(--tempo) var(--settle)}.billnum small{font-size:3.8cqw;color:var(--sub)}.billing[data-year=true]{--direction:-1}@keyframes billroll{from{transform:translateY(calc(95% * var(--direction,1))) rotateX(var(--depth));opacity:.2}to{transform:none;opacity:1}}`}</style>

      <div
        className="billing"
        data-year={year}
        style={{ "--depth": depth + "deg" } as React.CSSProperties}
      >
        <div className="wave-row">
          {(cn ? ["月付", "年付"] : ["Monthly", "Yearly"]).map((v, i) => (
            <button
              type="button"
              className="wave-key"
              key={v}
              aria-pressed={year === !!i}
              onClick={() => set(!!i)}
            >
              {v}
            </button>
          ))}
        </div>
        <div className="billnum">
          <b key={price}>
            {"$"}
            {price}
          </b>
          <small>{cn ? "/ 月" : "/ mo"}</small>
        </div>
        <output className="engraved">
          {year
            ? cn
              ? "全年 $240，节省 20%"
              : "$240 per year · Save 20%"
            : cn
              ? "每月结算"
              : "Billed monthly"}
        </output>
      </div>
    </div>
  );
}
