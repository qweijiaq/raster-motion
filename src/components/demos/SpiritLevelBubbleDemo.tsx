"use client";
import React, { useState } from "react";

export function SpiritLevelBubbleDemo({
  lang = "zh",
  sceneId = "lime",
  duration = 560,
  tilt = 0,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  tilt?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const liquid = sceneId === "amber" ? "#FEF3C7" : "#DCFCE7";
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));
  const [deg, setDeg] = useState(Math.max(-18, Math.min(18, tilt)));
  const level = Math.abs(deg) <= 1;

  return (
    <div className="rm-slb" style={{ "--slb-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-slb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-slb{background:#111112;color:#F4F4F5}
        .rm-slb *{box-sizing:border-box}
        .slb-read{font-size:6cqw;font-weight:720;letter-spacing:-.04em}
        .slb-read.is-ok{color:#16A34A}
        .slb-bar{position:relative;width:72cqw;height:14cqw;background:#18181B;border-radius:3cqw;display:flex;align-items:center;justify-content:center;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.18);transition:transform var(--slb-ms) cubic-bezier(.22,1,.36,1)}
        .slb-vial{position:relative;width:54cqw;height:7.6cqw;background:${liquid};border-radius:99px;overflow:hidden;box-shadow:inset 0 .4cqw 1cqw rgba(0,0,0,.18)}
        .slb-mark{position:absolute;top:0;bottom:0;width:2px;background:rgba(24,24,27,.45)}
        .slb-bubble{position:absolute;top:1.1cqw;left:50%;width:11cqw;height:5.4cqw;margin-left:-5.5cqw;border-radius:99px;background:rgba(255,255,255,.92);border:1.5px solid rgba(24,24,27,.18);box-shadow:inset 0 -.4cqw .6cqw rgba(0,0,0,.08);transition:transform var(--slb-ms) cubic-bezier(.2,.9,.3,1)}
        .slb-slider{width:60cqw;accent-color:#16A34A;cursor:pointer}
        .slb-snap{appearance:none;border:0;background:rgba(128,128,128,.14);color:inherit;font:inherit;font-size:2cqw;font-weight:620;padding:.8cqw 2.2cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-slb *{transition:none!important}}
      `}</style>
      <div className={`slb-read ${level ? "is-ok" : ""}`}>{deg.toFixed(1)}°</div>
      <div className="slb-bar" style={{ transform: `rotate(${deg}deg)` }}>
        <div className="slb-vial">
          <span className="slb-mark" style={{ left: "38%" }} />
          <span className="slb-mark" style={{ left: "62%" }} />
          <div className="slb-bubble" style={{ transform: `translateX(${-deg * 1.15}cqw)` }} />
        </div>
      </div>
      <input type="range" className="slb-slider" min={-16} max={16} step={0.5} value={deg} onChange={(e) => setDeg(Number(e.target.value))} aria-label={cn ? "水平仪倾角" : "Tilt angle"} />
      <button type="button" className="slb-snap" onClick={() => setDeg(0)}>{level ? (cn ? "已水平" : "Level") : cn ? "归零校准" : "Snap to 0°"}</button>
    </div>
  );
}
