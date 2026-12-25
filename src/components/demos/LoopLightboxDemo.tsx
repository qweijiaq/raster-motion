"use client";
import React, { useState } from "react";

export function LoopLightboxDemo({
  lang = "zh",
  sceneId = "light",
  duration = 400,
  travel = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const plates = [
    {
      bg: "#18181B",
      accent: "#E0311F",
      title: "NO. 01",
      sub: lang === "zh" ? "圆与方" : "Circle & Square",
    },
    {
      bg: "#E0311F",
      accent: "#FFFFFF",
      title: "NO. 02",
      sub: lang === "zh" ? "节奏" : "Rhythm",
    },
    {
      bg: "#FFFFFF",
      accent: "#18181B",
      title: "NO. 03",
      sub: lang === "zh" ? "留白" : "Whitespace",
    },
  ];

  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  const step = (d: number) => {
    setDir(d);
    setIdx((i) => (i + d + plates.length) % plates.length);
  };

  const p = plates[idx];

  return (
    <div
      className="rm-ll"
      data-craft="loop-lightbox"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--ll-ms": `${ms}ms`, "--ll-t": `${travel}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-ll{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ll[data-dark="true"],[data-theme="dark"] .rm-ll{background:#111112;color:#F4F4F5}
        .rm-ll *{box-sizing:border-box}
        .ll-frame{position:relative;width:62cqw;height:40cqw;border-radius:3.4cqw;overflow:hidden;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.16)}
        .ll-plate{position:absolute;inset:0;padding:4.2cqw;display:flex;flex-direction:column;justify-content:space-between;animation:ll-in var(--ll-ms) var(--settle)}
        @keyframes ll-in{from{opacity:0;transform:translateX(calc(var(--ll-d, 1) * var(--ll-t)))}to{opacity:1;transform:none}}
        .ll-plate strong{font-size:2.64cqw;letter-spacing:.16em;font-weight:650}
        .ll-plate span{font-size:5.2cqw;font-weight:680;letter-spacing:-.025em}
        .ll-shape{position:absolute;right:5cqw;top:50%;width:18cqw;height:18cqw;margin-top:-9cqw;border-radius:50%}
        .ll-foot{display:flex;align-items:center;gap:2.6cqw}
        .ll-btn{appearance:none;border:0;width:6.8cqw;height:6.8cqw;border-radius:50%;background:rgba(128,128,128,.12);color:inherit;font-size:3.05cqw;cursor:pointer;display:grid;place-items:center}
        .ll-pips{display:flex;gap:.9cqw;align-items:center}
        .ll-pip{height:1.2cqw;border-radius:99px;background:rgba(128,128,128,.3);transition:width var(--ll-ms) var(--settle),background-color 200ms ease}
        @media(prefers-reduced-motion:reduce){.rm-ll *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="ll-frame">
        <div
          key={idx}
          className="ll-plate"
          style={
            {
              background: p.bg,
              color: idx === 2 ? "#18181B" : "#FFFFFF",
              "--ll-d": dir,
            } as React.CSSProperties
          }
        >
          <strong>{p.title}</strong>
          <i
            className="ll-shape"
            style={{ background: p.accent }}
            aria-hidden
          />
          <span>{p.sub}</span>
        </div>
      </div>

      <div className="ll-foot">
        <button
          type="button"
          className="ll-btn"
          onClick={() => step(-1)}
          aria-label="Prev"
        >
          ‹
        </button>
        <div className="ll-pips">
          {plates.map((_, i) => (
            <span
              key={i}
              className="ll-pip"
              style={{
                width: idx === i ? "4.6cqw" : "1.2cqw",
                background: idx === i ? "#E0311F" : undefined,
              }}
            />
          ))}
        </div>
        <button
          type="button"
          className="ll-btn"
          onClick={() => step(1)}
          aria-label="Next"
        >
          ›
        </button>
      </div>
    </div>
  );
}
