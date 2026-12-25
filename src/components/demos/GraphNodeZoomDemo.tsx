"use client";
import React, { useState } from "react";

export function GraphNodeZoomDemo({
  lang = "zh",
  sceneId = "light",
  duration = 370,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const [n, setN] = useState(0);

  const options = [t("总览", "All"), t("核心", "Focus"), t("邻域", "Nearby")];
  return (
    <div
      data-craft="graph-node-zoom"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="graph-node-zoom"] .graph{height:31cqw;width:69cqw;overflow:hidden}'
        }
      </style>
      <div className="graph">
        <svg
          viewBox="0 0 200 90"
          height="100%"
          style={{
            transform: "scale(" + [1, 1.34, 1.19][n] + ")",
            transition: "transform var(--move)",
          }}
        >
          <path
            d="M12 56L64 18L100 45L140 65L175 26M48 68L100 45L152 24"
            fill="none"
            stroke="var(--sub)"
            strokeOpacity=".45"
          />
          {[
            [12, 56],
            [64, 18],
            [140, 65],
            [175, 26],
            [48, 68],
            [152, 24],
            [100, 45],
          ].map(([x, y], i) => (
            <circle
              key={i}
              style={{
                opacity: n && (i === 0 || i === 3) ? 0 : 1,
                transition: "opacity var(--move)",
              }}
              cx={x}
              cy={y}
              r={i === 6 ? 8 : 5}
              fill={i === 6 ? "#e0311f" : "var(--ink)"}
            />
          ))}
        </svg>
      </div>
      <div
        className="choose"
        role="group"
        aria-label={t("放大关系图的中心", "Zoom into the graph")}
        style={
          { "--count": options.length, "--index": n } as React.CSSProperties
        }
      >
        <i aria-hidden />
        {options.map((v, i) => (
          <button
            type="button"
            key={v}
            aria-pressed={n === i}
            onClick={() => setN(i)}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
