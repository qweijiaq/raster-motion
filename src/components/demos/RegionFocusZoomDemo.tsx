"use client";
import React, { useState } from "react";

export function RegionFocusZoomDemo({
  lang = "zh",
  sceneId = "light",
  duration = 460,
  zoom = 19,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  zoom?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));

  const zones = [
    { id: "all", label: lang === "zh" ? "总览" : "All", s: 1, x: 0, y: 0 },
    {
      id: "a",
      label: lang === "zh" ? "区域 A" : "Zone A",
      s: zoom / 10,
      x: 24,
      y: 20,
    },
    {
      id: "b",
      label: lang === "zh" ? "区域 B" : "Zone B",
      s: zoom / 10,
      x: -24,
      y: -18,
    },
  ];

  const [active, setActive] = useState(0);
  const z = zones[active];

  return (
    <div
      className="rm-rfz"
      data-craft="region-focus-zoom"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-rfz{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-rfz[data-dark="true"],[data-theme="dark"] .rm-rfz{background:#111112;color:#F4F4F5}
        .rm-rfz *{box-sizing:border-box}
        .rfz-frame{position:relative;width:64cqw;height:40cqw;border-radius:3.2cqw;overflow:hidden;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.12)}
        .rm-rfz[data-dark="true"] .rfz-frame,[data-theme="dark"] .rm-rfz .rfz-frame{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .rfz-map{width:100%;height:100%;transition:transform ${ms}ms var(--settle)}
        .rfz-tabs{display:flex;gap:1cqw}
        .rfz-tabs button{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2.1cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease}
        .rfz-tabs button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-rfz[data-dark="true"] .rfz-tabs button[aria-pressed="true"],[data-theme="dark"] .rm-rfz .rfz-tabs button[aria-pressed="true"]{background:#E0311F;color:#FFFFFF}
        @media(prefers-reduced-motion:reduce){.rm-rfz *{transition:none!important}}
      `}</style>

      <div className="rfz-frame">
        <div
          className="rfz-map"
          style={{
            transform: `scale(${z.s.toFixed(2)}) translate(${z.x}%, ${z.y}%)`,
          }}
        >
          <svg viewBox="0 0 320 200" width="100%" height="100%" aria-hidden>
            <g stroke="currentColor" strokeOpacity="0.1" strokeWidth="1">
              <line x1="80" y1="0" x2="80" y2="200" />
              <line x1="160" y1="0" x2="160" y2="200" />
              <line x1="240" y1="0" x2="240" y2="200" />
              <line x1="0" y1="66" x2="320" y2="66" />
              <line x1="0" y1="133" x2="320" y2="133" />
            </g>
            <circle
              cx="80"
              cy="66"
              r="26"
              fill="#E0311F"
              fillOpacity={active === 1 ? 1 : 0.78}
            />
            <text
              x="80"
              y="70"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="700"
            >
              A
            </text>
            <rect
              x="206"
              y="108"
              width="68"
              height="50"
              rx="8"
              fill="currentColor"
              fillOpacity={active === 2 ? 0.92 : 0.75}
            />
            <text
              x="240"
              y="137"
              textAnchor="middle"
              fill={dark ? "#18181B" : "#FFFFFF"}
              fontSize="12"
              fontWeight="700"
            >
              B
            </text>
          </svg>
        </div>
      </div>

      <div className="rfz-tabs">
        {zones.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
