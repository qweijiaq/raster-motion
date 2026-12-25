"use client";
import React, { useState } from "react";
import { usePull, dragAxis } from "./wave-input";
export function LouvreBlindsTiltDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 380,
  angle = 48,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [tilt, set] = useState(angle);
  const pull = usePull(
    (x, y) => set((v) => Math.max(0, Math.min(80, Math.round(v + y * 3)))),
    () => set(tilt >= 40 ? 0 : 72),
  );
  return (
    <div
      data-craft="louvre-blinds-tilt"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.slatview{position:relative;display:grid;gap:0;width:54cqw;border-radius:1.6cqw;padding:1.3cqw;background:linear-gradient(#d8d7d0,#fff5d1);perspective:110cqw;overflow:hidden;box-shadow:var(--lift-shadow)}
.slatview:before{content:"";background:#fff5c2;position:absolute;inset:0;opacity:var(--lit);transition:opacity var(--tempo)}.slatview i{display:block;height:5.6cqw;background:linear-gradient(#565657,#222225);box-shadow:0 1cqw 1.2cqw #0002;transform:rotateX(var(--tilt));transition:transform var(--tempo) var(--settle)}[data-wave]:has(.wave-scale[data-grab]) .slatview i{transition:none}`}</style>

      <button
        type="button"
        className="slatview"
        {...pull.handlers}
        aria-label={cn ? "拉动百叶窗" : "Pull blinds"}
        style={
          { "--lit": tilt / 80, "--tilt": tilt + "deg" } as React.CSSProperties
        }
      >
        {Array.from({ length: 7 }, (_, i) => (
          <i key={i} />
        ))}
      </button>
      <div className="wave-row">
        <div
          className="wave-scale"
          style={{ width: "45cqw" }}
          {...dragAxis(cn ? "百叶窗倾角" : "Blind angle", tilt, 0, 80, set)}
        >
          <i style={{ width: tilt * 1.25 + "%" }} />
          <b style={{ left: tilt * 1.25 + "%" }} />
        </div>
        <output className="readout">{tilt}°</output>
      </div>
    </div>
  );
}
