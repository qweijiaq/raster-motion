"use client";
import React, { useState } from "react";

export function CassetteTapeDeckDemo({
  lang = "zh",
  sceneId = "clear",
  duration = 400,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "smoke";
  const [mode, setMode] = useState<"stop" | "play" | "ff">("play");
  const spinSec = reducedMotion ? 0 : mode === "ff" ? 0.6 / (speed / 100) / speedScale : mode === "play" ? 2.4 / (speed / 100) / speedScale : 0;
  void duration;

  return (
    <div className="rm-ctd" data-dark={dark ? "true" : undefined}>
      <style>{`
        @keyframes ctdSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        .rm-ctd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-ctd[data-dark="true"],[data-theme="dark"] .rm-ctd{background:#111112;color:#F4F4F5}
        .rm-ctd *{box-sizing:border-box}
        .ctd-shell{width:64cqw;height:38cqw;background:#FFFFFF;border-radius:2.4cqw;border:1px solid rgba(0,0,0,.08);box-shadow:0 2cqw 4cqw rgba(0,0,0,.11);padding:3.4cqw;display:flex;flex-direction:column;justify-content:space-between}
        .rm-ctd[data-dark="true"] .ctd-shell,[data-theme="dark"] .rm-ctd .ctd-shell{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .ctd-lbl{display:flex;justify-content:space-between;font-size:1.9cqw;font-weight:700;letter-spacing:.08em;color:#8E8E93;border-bottom:1.5px solid #E0311F;padding-bottom:.8cqw}
        .ctd-win{height:18cqw;background:#18181B;border-radius:1.6cqw;display:flex;align-items:center;justify-content:space-around;padding:0 5cqw;position:relative}
        .ctd-reel{width:11cqw;height:11cqw;border-radius:50%;border:1.1cqw solid #E4E4E7;display:grid;place-items:center;position:relative}
        .ctd-reel::before,.ctd-reel::after{content:"";position:absolute;background:#E4E4E7;border-radius:99px}
        .ctd-reel::before{width:100%;height:.9cqw}
        .ctd-reel::after{height:100%;width:.9cqw}
        .ctd-reel.is-on{animation:ctdSpin var(--ctd-s) linear infinite}
        .ctd-tape{width:14cqw;height:3cqw;border-radius:99px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14)}
        .ctd-keys{display:flex;gap:1.4cqw}
        .ctd-key{appearance:none;border:1px solid rgba(128,128,128,.2);background:#FFFFFF;color:#18181B;font:inherit;font-size:2cqw;font-weight:640;padding:.9cqw 2.4cqw;border-radius:1.2cqw;cursor:pointer;transition:transform 120ms ease,background-color 160ms ease}
        .rm-ctd[data-dark="true"] .ctd-key,[data-theme="dark"] .rm-ctd .ctd-key{background:#27272A;color:#F4F4F5}
        .ctd-key.is-on{background:#E0311F;color:#FFFFFF;border-color:#E0311F;transform:translateY(.3cqw)}
        @media(prefers-reduced-motion:reduce){.ctd-reel{animation:none!important}}
      `}</style>
      <div className="ctd-shell">
        <div className="ctd-lbl"><span>SIDE A · STEREO</span><span>{mode === "ff" ? "FF 4×" : mode === "play" ? "PLAY" : "STOP"}</span></div>
        <div className="ctd-win">
          <div className={`ctd-reel ${spinSec > 0 ? "is-on" : ""}`} style={{ "--ctd-s": `${spinSec}s` } as React.CSSProperties} />
          <div className="ctd-tape" />
          <div className={`ctd-reel ${spinSec > 0 ? "is-on" : ""}`} style={{ "--ctd-s": `${spinSec}s` } as React.CSSProperties} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.8cqw", color: "#8E8E93" }}>
          <span>TYPE II · CHROME</span><span>90 MIN</span>
        </div>
      </div>
      <div className="ctd-keys">
        <button type="button" className={`ctd-key ${mode === "play" ? "is-on" : ""}`} onClick={() => setMode("play")}>{cn ? "播放" : "Play"}</button>
        <button type="button" className={`ctd-key ${mode === "ff" ? "is-on" : ""}`} onClick={() => setMode("ff")}>{cn ? "快进" : "FF"}</button>
        <button type="button" className={`ctd-key ${mode === "stop" ? "is-on" : ""}`} onClick={() => setMode("stop")}>{cn ? "停止" : "Stop"}</button>
      </div>
    </div>
  );
}
