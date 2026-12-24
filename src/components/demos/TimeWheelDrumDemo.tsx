"use client";
import React, { useState } from "react";

const HOURS = [8, 9, 10, 11, 12];
const MINS = ["00", "15", "30", "45"];

export function TimeWheelDrumDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  depth = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  depth?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const [h, setH] = useState(1);
  const [m, setM] = useState(2);
  void sceneId;
  void depth;

  return (
    <div className="rm-twd" style={{ "--twd-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-twd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-twd{background:#111112;color:#F4F4F5}
        .rm-twd *{box-sizing:border-box}
        .twd-box{position:relative;display:flex;align-items:center;gap:2cqw;background:#FFFFFF;padding:3cqw 5cqw;border-radius:2.8cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.1);border:1px solid rgba(0,0,0,.07)}
        [data-theme="dark"] .twd-box{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .twd-col{display:flex;flex-direction:column;align-items:center;width:14cqw;height:28cqw;overflow:hidden;position:relative;cursor:pointer;mask-image:linear-gradient(180deg,transparent,#000 28%,#000 72%,transparent)}
        .twd-track{display:flex;flex-direction:column;transition:transform var(--twd-ms) cubic-bezier(.22,1,.36,1)}
        .twd-item{height:9.3cqw;display:grid;place-items:center;font-size:6cqw;font-weight:720;letter-spacing:-.04em}
        .twd-rail{position:absolute;left:3cqw;right:3cqw;top:50%;height:9.4cqw;margin-top:-4.7cqw;border-top:1px solid rgba(224,49,31,.4);border-bottom:1px solid rgba(224,49,31,.4);pointer-events:none}
        .twd-colon{font-size:5cqw;font-weight:720;color:#E0311F}
        .twd-lbl{font-size:2cqw;color:#8E8E93;font-weight:600}
        @media(prefers-reduced-motion:reduce){.rm-twd *{transition:none!important}}
      `}</style>
      <div className="twd-box">
        <div className="twd-rail" />
        <div className="twd-col" onClick={() => setH((v) => (v + 1) % HOURS.length)}>
          <div className="twd-track" style={{ transform: `translateY(${(1 - h) * 9.3}cqw)` }}>
            {HOURS.map((v) => <div key={v} className="twd-item">{String(v).padStart(2, "0")}</div>)}
          </div>
        </div>
        <span className="twd-colon">:</span>
        <div className="twd-col" onClick={() => setM((v) => (v + 1) % MINS.length)}>
          <div className="twd-track" style={{ transform: `translateY(${(1 - m) * 9.3}cqw)` }}>
            {MINS.map((v) => <div key={v} className="twd-item">{v}</div>)}
          </div>
        </div>
      </div>
      <div className="twd-lbl">{cn ? "点击滚轮列拨动时间" : "Click columns to roll time"}</div>
    </div>
  );
}
