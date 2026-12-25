"use client";
import React, { useState } from "react";
export function DonutSegmentFocusDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  lift = 6,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [pick, set] = useState(0);
  const values = [42, 33, 25],
    names = cn ? ["设计", "开发", "测试"] : ["Design", "Build", "Test"];
  const point = (n: number, r: number) => [
    Math.sin((n * Math.PI) / 50) * r,
    -Math.cos((n * Math.PI) / 50) * r,
  ];
  return (
    <div
      data-craft="donut-segment-focus"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.ringsplit{display:flex;align-items:center;gap:3cqw}.ringchart{width:48cqw;position:relative}.ringchart circle{transition:transform var(--tempo) var(--snap),stroke var(--tempo)}.ringchart output.wave-step{position:absolute;inset:0;display:grid;place-items:center;font-size:6cqw;font-weight:590;pointer-events:none}.ringkey{display:grid;gap:1.6cqw}`}</style>

      <div className="ringsplit">
        <div className="ringchart">
          <svg viewBox="-60 -60 120 120" width="100%" aria-hidden>
            {values.map((v, i) => {
              const a = [0, 42, 75][i],
                [x, y] = point(a + v / 2, pick === i ? lift : 0);
              return (
                <circle
                  key={i}
                  cx="0"
                  cy="0"
                  r="42"
                  pathLength="100"
                  strokeDasharray={`${v - 1.2} ${101.2 - v}`}
                  strokeDashoffset={-a}
                  fill="none"
                  strokeWidth="13"
                  stroke={
                    pick === i
                      ? "var(--accent)"
                      : i === 0
                        ? "var(--ink)"
                        : i === 1
                          ? "#77777f"
                          : "#b4b4bc"
                  }
                  style={{
                    cursor: "pointer",
                    transform: `translate(${x}px,${y}px) rotate(-90deg)`,
                  }}
                  onClick={() => set(i)}
                />
              );
            })}
          </svg>
          <output className="wave-step" key={pick}>
            {values[pick]}%
          </output>
        </div>
        <div className="ringkey">
          {names.map((s, i) => (
            <button
              type="button"
              key={i}
              aria-pressed={i === pick}
              className="wave-key"
              onClick={() => set(i)}
            >
              {s}　{values[i]}%
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
