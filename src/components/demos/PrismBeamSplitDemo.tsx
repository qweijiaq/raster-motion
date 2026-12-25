"use client";
import React, { useState } from "react";
export function PrismBeamSplitDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  spread = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  spread?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [split, set] = useState(true);
  const colors = [
    "#f45842",
    "#ffaa44",
    "#f9d956",
    "#61c58b",
    "#6a96ff",
    "#bd8dfe",
  ];
  return (
    <div
      data-craft="prism-beam-split"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.spectrum{width:77cqw;border-radius:2.5cqw;overflow:hidden;background:#1c1c20;box-shadow:var(--lift-shadow)}.spectrum path{transition:transform var(--tempo) var(--settle),stroke var(--tempo)}`}</style>

      <button
        type="button"
        className="spectrum"
        aria-pressed={split}
        aria-label={cn ? "切换分光" : "Toggle dispersion"}
        onClick={() => set(!split)}
      >
        <svg viewBox="0 0 170 90" width="100%" aria-hidden>
          <path
            d="M8 46H68L94 42"
            stroke="#fafafa"
            strokeWidth="2.2"
            fill="none"
          />
          <path
            d="M82 13L117 74H47Z"
            fill="#fff1"
            stroke="#f4f4f6"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {colors.map((c, i) => (
            <path
              key={c}
              d="M94 42H161"
              stroke={split ? c : "#fff"}
              strokeWidth="2.15"
              style={{
                transformOrigin: "94px 42px",
                transform: `rotate(${split ? ((i - 2.5) * spread) / 2.5 : 0}deg)`,
                transitionDelay: i * ms * 0.044 + "ms",
              }}
            />
          ))}
        </svg>
      </button>
      <button type="button" className="wave-key" onClick={() => set(!split)}>
        {split ? (cn ? "合成白光" : "Combine") : cn ? "色散" : "Disperse"}
      </button>
    </div>
  );
}
