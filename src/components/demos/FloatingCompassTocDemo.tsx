"use client";
import React, { useState } from "react";

const SECTIONS = ["INTRO", "GRID", "MOTION", "TYPE", "COLOR", "SPEC", "NOTES"];

export function FloatingCompassTocDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 280,
  spread = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  spread?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const [active, setActive] = useState(2);
  void sceneId;

  return (
    <div className="rm-fct" style={{ "--fct-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-fct{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;align-items:center;justify-content:center;gap:6cqw;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-fct{background:#111112;color:#F4F4F5}
        .rm-fct *{box-sizing:border-box}
        .fct-rail{display:flex;flex-direction:column;gap:2.6cqw}
        .fct-row{appearance:none;border:0;background:transparent;padding:0;display:flex;align-items:center;gap:2cqw;cursor:pointer;color:inherit}
        .fct-tick{height:.5cqw;border-radius:99px;background:rgba(128,128,128,.35);transition:width var(--fct-ms) cubic-bezier(.22,1,.36,1),background-color 180ms ease}
        .fct-lbl{font-size:2cqw;font-weight:650;letter-spacing:.08em;color:#8E8E93;transition:color 180ms ease}
        .fct-read{background:#FFFFFF;padding:4cqw 5cqw;border-radius:2.4cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);border:1px solid rgba(0,0,0,.06);min-width:30cqw}
        [data-theme="dark"] .fct-read{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .fct-num{font-size:5.4cqw;font-weight:750;color:#E0311F;letter-spacing:-.04em}
        @media(prefers-reduced-motion:reduce){.rm-fct *{transition:none!important}}
      `}</style>
      <div className="fct-rail">
        {SECTIONS.map((s, i) => {
          const dist = Math.abs(i - active);
          const w = Math.max(3.5, 11 - dist * (spread / 6));
          return (
            <button key={s} type="button" className="fct-row" onClick={() => setActive(i)}>
              <span className="fct-tick" style={{ width: `${w}cqw`, background: dist === 0 ? "#E0311F" : undefined }} />
              <span className="fct-lbl" style={{ color: dist === 0 ? "#E0311F" : undefined }}>{s}</span>
            </button>
          );
        })}
      </div>
      <div className="fct-read">
        <div className="fct-num">0{active + 1}</div>
        <div style={{ fontSize: "2.8cqw", fontWeight: 680, marginTop: "1cqw" }}>{SECTIONS[active]}</div>
        <div style={{ fontSize: "1.9cqw", color: "#8E8E93", marginTop: "1cqw" }}>{cn ? "邻近刻度按距离渐变展开" : "Ticks fan out by proximity"}</div>
      </div>
    </div>
  );
}
