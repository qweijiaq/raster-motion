"use client";
import React, { useState } from "react";

export function MicroToggleWaveDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  stagger = 36,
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
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);
  const [on, setOn] = useState(true);
  return (
    <div
      className="rm-mtw"
      data-craft="micro-toggle-wave"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--mtw-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-mtw{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-mtw[data-dark="true"],[data-theme="dark"] .rm-mtw{background:#111112;color:#F4F4F5}
        .rm-mtw *{box-sizing:border-box}
        .mtw-switch{appearance:none;border:0;width:22cqw;height:12.4cqw;border-radius:99px;background:rgba(128,128,128,.24);position:relative;cursor:pointer;padding:0;transition:background-color 220ms ease}
        .mtw-switch[aria-checked="true"]{background:#18181B}
        .rm-mtw[data-dark="true"] .mtw-switch[aria-checked="true"],[data-theme="dark"] .rm-mtw .mtw-switch[aria-checked="true"]{background:#E0311F}
        .mtw-knob{position:absolute;top:1.4cqw;left:1.4cqw;width:9.6cqw;height:9.6cqw;border-radius:50%;background:#FFFFFF;box-shadow:0 .6cqw 1.6cqw rgba(0,0,0,.22);transition:transform var(--mtw-ms) cubic-bezier(.34,1.38,.64,1)}
        .mtw-switch[aria-checked="true"] .mtw-knob{transform:translateX(9.6cqw)}
        .mtw-wave{display:flex;gap:2cqw}
        .mtw-tile{width:10.4cqw;height:10.4cqw;border-radius:2.4cqw;background:rgba(128,128,128,.14);transition:transform var(--mtw-ms) cubic-bezier(.34,1.38,.64,1),background-color var(--mtw-ms) ease}
        .mtw-tile[data-on="true"]{background:#E0311F;transform:translateY(-1.8cqw) scale(1.06)}
        @media(prefers-reduced-motion:reduce){.rm-mtw *{transition:none!important}}
      `}</style>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={lang === "zh" ? "波纹开关" : "Wave switch"}
        className="mtw-switch"
        onClick={() => setOn((v) => !v)}
      >
        <span className="mtw-knob" aria-hidden />
      </button>
      <div className="mtw-wave" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <i
            key={i}
            className="mtw-tile"
            data-on={on}
            style={{ transitionDelay: `${(on ? i : 3 - i) * stg}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
