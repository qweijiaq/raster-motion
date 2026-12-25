"use client";
import React, { useState } from "react";

export function FrameStepperDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
  gap = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  gap?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const frames = [
    "#18181B",
    "#3F3F46",
    "#E0311F",
    "#71717A",
    "#27272A",
    "#D4D4D8",
  ];
  const [idx, setIdx] = useState(2);
  const spacing = Math.min(2.6, Math.max(0.5, gap * 0.16));

  return (
    <div
      className="rm-fs"
      data-craft="frame-stepper"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--fs-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-fs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-fs[data-dark="true"],[data-theme="dark"] .rm-fs{background:#111112;color:#F4F4F5}
        .rm-fs *{box-sizing:border-box}
        .fs-view{position:relative;width:100%;height:24cqw;display:flex;align-items:center;justify-content:center;overflow:hidden}
        .fs-track{display:flex;align-items:center;transition:transform var(--fs-ms) var(--settle)}
        .fs-cell{appearance:none;border:0;width:11.8cqw;height:17cqw;border-radius:2cqw;flex:none;cursor:pointer;display:flex;align-items:flex-end;justify-content:flex-start;padding:1.4cqw;color:#FFFFFF;font:inherit;font-size:2.52cqw;font-weight:620;transition:opacity var(--fs-ms) ease,transform var(--fs-ms) var(--settle)}
        .fs-cell[data-act="false"]{opacity:.65;transform:scale(.93) translateY(1cqw)}
        .fs-bar{display:flex;align-items:center;gap:2cqw}
        .fs-bar button{appearance:none;border:0;width:7.2cqw;height:7.2cqw;border-radius:50%;background:rgba(128,128,128,.12);color:inherit;font-size:3.13cqw;cursor:pointer;display:grid;place-items:center}
        .fs-bar button:disabled{opacity:.28;cursor:default}
        .fs-read{font-size:2.96cqw;font-weight:640;min-width:11cqw;text-align:center}
        @media(prefers-reduced-motion:reduce){.rm-fs *{transition:none!important}}
      `}</style>

      <div className="fs-view">
        <div
          className="fs-track"
          style={{
            gap: `${spacing}cqw`,
          }}
        >
          {frames.map((color, i) => (
            <button
              key={i}
              type="button"
              className="fs-cell"
              tabIndex={idx === i ? 0 : -1}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                  e.preventDefault();
                  const n = Math.max(
                    0,
                    Math.min(
                      frames.length - 1,
                      i + (e.key === "ArrowLeft" ? -1 : 1),
                    ),
                  );
                  setIdx(n);
                  e.currentTarget.parentElement
                    ?.querySelectorAll<HTMLButtonElement>("button")
                    [n]?.focus({ preventScroll: true });
                }
              }}
              aria-pressed={idx === i}
              data-act={idx === i}
              style={{
                background: color,
                color: i === 5 ? "#18181B" : "#FFFFFF",
              }}
              onClick={() => setIdx(i)}
            >
              0{i + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="fs-bar">
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => setIdx((v) => Math.max(0, v - 1))}
          aria-label={lang === "zh" ? "上一帧" : "Prev frame"}
        >
          ‹
        </button>
        <span className="fs-read" aria-live="polite">
          0{idx + 1} / 0{frames.length}
        </span>
        <button
          type="button"
          disabled={idx === frames.length - 1}
          onClick={() => setIdx((v) => Math.min(frames.length - 1, v + 1))}
          aria-label={lang === "zh" ? "下一帧" : "Next frame"}
        >
          ›
        </button>
      </div>
    </div>
  );
}
