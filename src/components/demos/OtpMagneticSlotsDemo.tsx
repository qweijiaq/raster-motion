"use client";
import React, { useState } from "react";

const SAMPLE = ["4", "8", "2", "9", "1", "6"];

export function OtpMagneticSlotsDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  stagger = 45,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  const [filled, setFilled] = useState(true);
  void sceneId;

  return (
    <div className="rm-oms" style={{ "--oms-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-oms{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-oms{background:#111112;color:#F4F4F5}
        .rm-oms *{box-sizing:border-box}
        .oms-row{display:flex;align-items:center;gap:1.4cqw}
        .oms-gap{width:2.2cqw;height:.4cqw;border-radius:99px;background:rgba(128,128,128,.35)}
        .oms-slot{width:9.2cqw;height:12cqw;border-radius:1.8cqw;background:#FFFFFF;border:1.5px solid rgba(0,0,0,.08);box-shadow:0 1.2cqw 2.4cqw rgba(0,0,0,.07);display:grid;place-items:center;font-size:4.8cqw;font-weight:720;transition:border-color 200ms ease,transform var(--oms-ms) cubic-bezier(.34,1.4,.64,1)}
        [data-theme="dark"] .oms-slot{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .oms-slot.is-on{border-color:#16A34A;transform:translateY(-.5cqw)}
        .oms-slot span{opacity:0;transform:translateY(2cqw) scale(.85);transition:opacity 180ms ease,transform var(--oms-ms) cubic-bezier(.34,1.45,.64,1)}
        .oms-slot.is-on span{opacity:1;transform:none}
        .oms-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:640;padding:1cqw 2.6cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .oms-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-oms *{transition:none!important}}
      `}</style>
      <div className="oms-row">
        {SAMPLE.map((d, i) => (
          <React.Fragment key={i}>
            {i === 3 && <span className="oms-gap" aria-hidden />}
            <div className={`oms-slot ${filled ? "is-on" : ""}`} style={{ transitionDelay: `${i * stagger}ms` }}>
              <span style={{ transitionDelay: `${i * stagger}ms` }}>{d}</span>
            </div>
          </React.Fragment>
        ))}
      </div>
      <button type="button" className="oms-btn" onClick={() => setFilled((v) => !v)}>
        {filled ? (cn ? "清空槽位" : "Clear code") : cn ? "逐位填入验证" : "Fill OTP digits"}
      </button>
    </div>
  );
}
