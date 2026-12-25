"use client";
import React, { useState } from "react";

const PRESETS = [
  { hpa: 996, zh: "雨势", en: "Rain" },
  { hpa: 1013, zh: "稳定", en: "Fair" },
  { hpa: 1028, zh: "晴朗", en: "Clear" },
];

export function BarometerNeedleTapDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 560,
  overshoot = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(1);
  const [tapped, setTapped] = useState(true);
  const cur = PRESETS[idx];
  const refDeg = ((cur.hpa - 990) / 45) * 180 - 90;
  const mainDeg = tapped ? refDeg : refDeg - overshoot * 0.7;

  return (
    <div
      className="rm-bnt"
      data-craft="barometer-needle-tap"
      data-wave=""
      data-still={reducedMotion}
      data-dark={dark ? "true" : undefined}
      style={{ "--bnt-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-bnt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-bnt[data-dark="true"],[data-theme="dark"] .rm-bnt{background:#111112;color:#F4F4F5}
        .rm-bnt *{box-sizing:border-box}
        .bnt-dial{width:46cqw;height:30cqw;background:#FFFFFF;border-radius:24cqw 24cqw 2cqw 2cqw;border:0;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:2.4cqw;cursor:pointer}
        .rm-bnt[data-dark="true"] .bnt-dial,[data-theme="dark"] .rm-bnt .bnt-dial{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .bnt-val{font-size:3.15cqw;font-weight:630;margin-top:-2cqw}
        .bnt-row{display:flex;gap:1.4cqw}
        .bnt-btn{min-height:8cqw;appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;font-size:2.7cqw;font-weight:620;padding:.85cqw 2cqw;border-radius:2.35cqw;cursor:pointer}
        .rm-bnt[data-dark="true"] .bnt-btn,[data-theme="dark"] .rm-bnt .bnt-btn{background:#27272A;color:#F4F4F5}
        .bnt-btn.is-on{background:#18181B;color:#FFFFFF;border-color:#18181B}
        .rm-bnt[data-dark="true"] .bnt-btn.is-on,[data-theme="dark"] .rm-bnt .bnt-btn.is-on{background:#F4F4F5;color:#18181B}
        .bnt-tap{min-height:8cqw;appearance:none;border:0;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.67cqw;font-weight:620;padding:.8cqw 2.2cqw;border-radius:2.35cqw;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-bnt *{transition:none!important}}
      .bnt-dial{border:0;padding:0;font:inherit;color:inherit}.bnt-dial:active svg{scale:.976}.bnt-dial svg{transition:scale .24s var(--spring)}.bnt-val{white-space:nowrap;display:block;text-align:center;width:100%}.bnt-tap:disabled{color:var(--sub);background:var(--tone)}
`}</style>
      <button
        type="button"
        className="bnt-dial"
        aria-label={cn ? "轻敲校准" : "Tap to align"}
        onClick={() => setTapped(true)}
      >
        <svg viewBox="0 0 120 72" width="100%" height="100%" aria-hidden>
          <path
            d="M14 62 A46 46 0 0 1 106 62"
            fill="none"
            stroke="rgba(128,128,128,0.28)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <g
            style={{
              transformOrigin: "60px 62px",
              transform: `rotate(${refDeg}deg)`,
              transition: `transform var(--bnt-ms) ease`,
            }}
          >
            <line
              x1="60"
              y1="62"
              x2="60"
              y2="20"
              stroke="#A1A1AA"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
          </g>
          <g
            style={{
              transformOrigin: "60px 62px",
              transform: `rotate(${mainDeg}deg)`,
              transition: `transform var(--bnt-ms) cubic-bezier(.34,1.4,.64,1)`,
            }}
          >
            <line
              x1="60"
              y1="62"
              x2="60"
              y2="18"
              stroke="#E0311F"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
          <circle cx="60" cy="62" r="4.5" fill="currentColor" />
        </svg>
        <span className="bnt-val">
          {cur.hpa} hPa · {cn ? cur.zh : cur.en}
        </span>
      </button>
      <div className="bnt-row">
        {PRESETS.map((p, i) => (
          <button
            key={p.hpa}
            type="button"
            className={`bnt-btn ${idx === i ? "is-on" : ""}`}
            aria-pressed={i === idx}
            onClick={() => {
              setIdx(i);
              setTapped(false);
            }}
          >
            {cn ? p.zh : p.en}
          </button>
        ))}
        <button
          type="button"
          className="bnt-tap"
          disabled={tapped}
          onClick={() => setTapped(true)}
        >
          {cn ? "轻敲表镜" : "Tap glass"}
        </button>
      </div>
    </div>
  );
}
