"use client";
import { dragAxis } from "./wave-input";
import React, { useState } from "react";

export function VernierCaliperMeasureDemo({
  lang = "zh",
  sceneId = "mm",
  duration = 320,
  width = 42,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  width?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const inch = sceneId === "in";
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [val, setVal] = useState(Math.max(5, Math.min(90, width)));
  const reading = inch
    ? (val / 25.4).toFixed(2) + " in"
    : val.toFixed(1) + " mm";

  return (
    <div
      className="rm-vcm"
      data-craft="vernier-caliper-measure"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--vcm-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-vcm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-vcm{background:#111112;color:#F4F4F5}
        .rm-vcm *{box-sizing:border-box}
        .vcm-read{font-size:6.4cqw;font-weight:630;letter-spacing:-.04em}
        .vcm-read span{color:#E0311F;font-size:3.15cqw;margin-left:.6cqw}
        .vcm-body{position:relative;width:72cqw;height:23cqw;background:#FFFFFF;border-radius:1.4cqw;border:0;box-shadow:0 1.8cqw 3.4cqw rgba(0,0,0,.1);overflow:hidden}
        [data-theme="dark"] .vcm-body{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .vcm-ticks{position:absolute;top:0;left:3.6cqw;right:3.6cqw;height:6cqw;display:flex;justify-content:space-between;align-items:flex-start}
        .vcm-tick{width:1px;background:rgba(128,128,128,.45)}
        .vcm-tick.maj{height:5cqw;background:#18181B}
        [data-theme="dark"] .vcm-tick.maj{background:#F4F4F5}
        .vcm-tick.min{height:2.8cqw}
        .vcm-gap{position:absolute;left:3.6cqw;bottom:2.8cqw;height:7cqw;background:rgba(224,49,31,.12);border-left:.45cqw solid #18181B;border-right:.45cqw solid #E0311F;border-radius:.4cqw;transition:width var(--vcm-ms) var(--settle)}
        [data-theme="dark"] .vcm-gap{border-left-color:#F4F4F5}
        .vcm-jaw{position:absolute;bottom:0;width:3.6cqw;height:12cqw;background:#18181B;border-radius:.8cqw .8cqw 0 0;transition:left var(--vcm-ms) var(--settle)}
        [data-theme="dark"] .vcm-jaw{background:#F4F4F5}
        .vcm-slider{width:68cqw;accent-color:#E0311F;cursor:pointer}
        .vcm-label{font-size:2.7cqw;color:var(--sub);font-weight:560}
        @media(prefers-reduced-motion:reduce){.rm-vcm *{transition:none!important}}
      .vcm-body:focus-visible .vcm-jaw{background:var(--signal)}.vcm-jaw::after{content:"";position:absolute;inset:25% 45%;background:var(--paper);opacity:.42}.vcm-gap{border-right:0;background:color-mix(in srgb,var(--ink) 6%,transparent)}.vcm-read{font-variant-numeric:tabular-nums}
`}</style>
      <div className="vcm-read">
        {reading.split(" ")[0]}
        <span>{reading.split(" ")[1]}</span>
      </div>
      <div
        className="vcm-body"
        {...dragAxis(cn ? "卡尺开口" : "Jaw opening", val, 5, 95, setVal)}
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuetext={reading}
      >
        <div className="vcm-ticks" aria-hidden>
          {Array.from({ length: 21 }).map((_, i) => (
            <span
              key={i}
              className={`vcm-tick ${i % 5 === 0 ? "maj" : "min"}`}
            />
          ))}
        </div>
        <div className="vcm-gap" style={{ width: `${(val - 5) * 0.72}cqw` }} />
        <div
          className="vcm-jaw"
          style={{ left: `calc(3.6cqw + ${(val - 5) * 0.72}cqw)` }}
        />
      </div>
      <div className="vcm-label">
        {cn ? "拖动游标测量间隙" : "Drag slide to measure"}
      </div>
    </div>
  );
}
