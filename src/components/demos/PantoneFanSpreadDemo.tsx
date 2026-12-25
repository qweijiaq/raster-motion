"use client";
import React, { useState } from "react";
export function PantoneFanSpreadDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 420,
  angle = 14,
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
  const [open, setOpen] = useState(true),
    [pick, choose] = useState(2);
  const colors = ["#7d291e", "#b82c17", "#df371f", "#ea7459", "#f1b9a8"];
  return (
    <div
      data-craft="pantone-fan-spread"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.inkfan{position:relative;width:66cqw;height:45cqw}.inkstrip{position:absolute;top:3cqw;left:calc(50% - 9cqw);width:7cqw;height:14cqw;transform-origin:9cqw 37cqw;transition:transform var(--tempo) var(--snap);background:none}.inkstrip[data-side="1"]{left:calc(50% + 2cqw);transform-origin:-2cqw 37cqw}.inkstrip[data-side="0"]{left:calc(50% - 3.5cqw);transform-origin:3.5cqw 37cqw}.inkpaper{position:absolute;display:block;top:0;left:0;width:18cqw;height:39cqw;padding:1.35cqw;background:white;color:#242424;box-shadow:0 1.5cqw 2.4cqw #0002;border-radius:1.3cqw}.inkstrip[data-side="1"] .inkpaper{left:-11cqw}.inkstrip[data-side="0"] .inkpaper{left:-5.5cqw}.inkpaper i{display:block;height:29cqw;border-radius:.45cqw}.inkpaper small{font-size:2.6cqw;display:block;padding-top:1.45cqw;font-weight:600}.inkfan .inkstrip:disabled{visibility:hidden;transition:visibility 0ms var(--tempo)}.inkstrip:is(:hover,:focus-visible) .inkpaper{translate:0 -1.5cqw}.inkpaper{transition:translate var(--tempo) var(--spring)}
`}</style>

      <div
        className="inkfan"
        style={
          {
            "--fan": (open ? Math.max(14, angle) : 0) + "deg",
          } as React.CSSProperties
        }
      >
        {colors.map((color, i) => (
          <button
            type="button"
            className="inkstrip"
            data-side={Math.sign(i - 2)}
            key={color}
            aria-label={color}
            aria-pressed={pick === i}
            disabled={!open && i !== pick}
            aria-hidden={!open && i !== pick}
            style={{
              transform: `rotate(calc(${i - 2} * var(--fan))) translateY(${pick === i ? -2 : 0}cqw)`,
              zIndex: pick === i ? 8 : 5 - Math.abs(i - 2),
              transitionDelay: Math.abs(i - 2) * ms * 0.055 + "ms",
            }}
            onClick={() => {
              choose(i);
              setOpen(true);
            }}
          >
            <span className="inkpaper">
              <i style={{ background: color }} />
              <small>{color}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="wave-row" style={{ marginTop: "1cqw" }}>
        <button
          className="wave-key primary"
          type="button"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (cn ? "合拢" : "Close") : cn ? "扇开" : "Spread"}
        </button>
        <output className="readout">{colors[pick]}</output>
      </div>
    </div>
  );
}
