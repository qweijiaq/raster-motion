"use client";
import React, { useState } from "react";

const STOPS = ["f/1.4", "f/2.8", "f/5.6", "f/11", "f/16"];

export function CameraApertureIrisDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 420,
  aperture = 52,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  aperture?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(1);
  const openR = Math.min(
    38,
    (((38 * 1.4) / Number(STOPS[idx].slice(2))) * aperture) / 52,
  );
  const iris = React.useId();

  return (
    <div
      className="rm-cai"
      data-craft="camera-aperture-iris"
      data-wave=""
      data-still={reducedMotion}
      data-dark={dark ? "true" : undefined}
      style={{ "--cai-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-cai{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-cai[data-dark="true"],[data-theme="dark"] .rm-cai{background:#111112;color:#F4F4F5}
        .rm-cai *{box-sizing:border-box}
        .cai-lens{width:42cqw;height:42cqw;border-radius:50%;background:#18181B;padding:2.6cqw;box-shadow:0 2.2cqw 4.2cqw rgba(0,0,0,.22),inset 0 0 0 1px rgba(255,255,255,.12);display:grid;place-items:center}
        .cai-ring{display:flex;gap:1.2cqw}
        .cai-btn{min-height:8cqw;appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;font-size:2.7cqw;font-weight:640;padding:.85cqw 1.8cqw;border-radius:2.35cqw;cursor:pointer;transition:all 160ms ease}
        .rm-cai[data-dark="true"] .cai-btn,[data-theme="dark"] .rm-cai .cai-btn{background:#27272A;color:#F4F4F5}
        .cai-btn.is-on{background:#E0311F;color:#FFFFFF;border-color:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-cai *{transition:none!important}}
      .cai-btn{padding-inline:2cqw}.cai-ring{display:flex;gap:1cqw}.cai-btn.is-on{background:var(--ink);color:var(--paper)}
`}</style>
      <div className="cai-lens">
        <svg
          viewBox="0 0 100 100"
          width="100%"
          height="100%"
          aria-label={cn ? "光圈叶片" : "Aperture blades"}
        >
          <defs>
            <clipPath id={iris}>
              <circle cx="50" cy="50" r="48" />
            </clipPath>
          </defs>
          <g clipPath={"url(#" + iris + ")"}>
            <circle cx="50" cy="50" r="48" fill="#fff9ed" />
            <g
              style={{
                transformOrigin: "50px 50px",
                transform: "rotate(" + idx * 9 + "deg)",
                transition: "transform var(--cai-ms) var(--settle)",
              }}
            >
              {Array.from({ length: 9 }, (_, i) => {
                const angle = i * 40,
                  y = 50 - openR,
                  x = 50 + openR * Math.tan(Math.PI / 9);
                return (
                  <path
                    key={i}
                    d={`M${100 - x} ${y} H${x} L86.397 -50 L13.603 -50 Z`}
                    transform={`rotate(${angle} 50 50)`}
                    fill={i % 2 ? "#313137" : "#27272c"}
                    stroke="#48484d"
                    strokeWidth=".45"
                    style={{ transition: "d var(--cai-ms) var(--settle)" }}
                  />
                );
              })}
            </g>
          </g>
        </svg>
      </div>
      <div className="cai-ring">
        {STOPS.map((s, i) => (
          <button
            key={s}
            type="button"
            className={`cai-btn ${idx === i ? "is-on" : ""}`}
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
