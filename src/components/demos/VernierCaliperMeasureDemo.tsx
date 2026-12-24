"use client";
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
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const [val, setVal] = useState(Math.max(5, Math.min(90, width)));
  const reading = inch ? (val / 25.4).toFixed(2) + " in" : val.toFixed(1) + " mm";

  return (
    <div className="rm-vcm" style={{ "--vcm-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-vcm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-vcm{background:#111112;color:#F4F4F5}
        .rm-vcm *{box-sizing:border-box}
        .vcm-read{font-size:6.4cqw;font-weight:720;letter-spacing:-.04em}
        .vcm-read span{color:#E0311F;font-size:3cqw;margin-left:.6cqw}
        .vcm-body{position:relative;width:78cqw;height:20cqw;background:#FFFFFF;border-radius:1.4cqw;border:1px solid rgba(0,0,0,.08);box-shadow:0 1.8cqw 3.4cqw rgba(0,0,0,.1);overflow:hidden}
        [data-theme="dark"] .vcm-body{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .vcm-ticks{position:absolute;top:0;left:6cqw;right:6cqw;height:6cqw;display:flex;justify-content:space-between;align-items:flex-start}
        .vcm-tick{width:1px;background:rgba(128,128,128,.45)}
        .vcm-tick.maj{height:5cqw;background:#18181B}
        [data-theme="dark"] .vcm-tick.maj{background:#F4F4F5}
        .vcm-tick.min{height:2.8cqw}
        .vcm-gap{position:absolute;left:6cqw;bottom:2.8cqw;height:7cqw;background:rgba(224,49,31,.12);border-left:.45cqw solid #18181B;border-right:.45cqw solid #E0311F;border-radius:.4cqw;transition:width var(--vcm-ms) cubic-bezier(.22,1,.36,1)}
        [data-theme="dark"] .vcm-gap{border-left-color:#F4F4F5}
        .vcm-jaw{position:absolute;bottom:0;width:8cqw;height:11.5cqw;background:#18181B;border-radius:.8cqw .8cqw 0 0;transition:left var(--vcm-ms) cubic-bezier(.22,1,.36,1)}
        [data-theme="dark"] .vcm-jaw{background:#F4F4F5}
        .vcm-slider{width:68cqw;accent-color:#E0311F;cursor:pointer}
        .vcm-label{font-size:2cqw;color:#8E8E93;font-weight:560}
        @media(prefers-reduced-motion:reduce){.rm-vcm *{transition:none!important}}
      `}</style>
      <div className="vcm-read">{reading.split(" ")[0]}<span>{reading.split(" ")[1]}</span></div>
      <div className="vcm-body">
        <div className="vcm-ticks" aria-hidden>
          {Array.from({ length: 21 }).map((_, i) => <span key={i} className={`vcm-tick ${i % 5 === 0 ? "maj" : "min"}`} />)}
        </div>
        <div className="vcm-gap" style={{ width: `${val * 0.66}cqw` }} />
        <div className="vcm-jaw" style={{ left: `calc(6cqw + ${val * 0.66}cqw)` }} />
      </div>
      <input
        type="range"
        className="vcm-slider"
        min={5}
        max={95}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        aria-label={cn ? "游标卡尺开口" : "Caliper opening"}
      />
      <div className="vcm-label">{cn ? "拖动游标测量间隙" : "Drag slide to measure"}</div>
    </div>
  );
}
