"use client";
import React, { useState } from "react";

export function ContactFanDeckDemo({
  lang = "zh",
  sceneId = "light",
  duration = 460,
  angle = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));
  const prints = [
    { bg: "#18181B", ink: "#FFFFFF", tag: "01", dot: "#E0311F" },
    { bg: "#FFFFFF", ink: "#18181B", tag: "02", dot: "#18181B" },
    { bg: "#E0311F", ink: "#FFFFFF", tag: "03", dot: "#FFFFFF" },
  ];
  const [active, setActive] = useState(1);
  return (
    <div
      className="rm-cfd"
      data-craft="contact-fan-deck"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--cfd-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-cfd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-cfd[data-dark="true"],[data-theme="dark"] .rm-cfd{background:#111112;color:#F4F4F5}
        .rm-cfd *{box-sizing:border-box}
        .cfd-stage{position:relative;width:54cqw;height:40cqw;display:flex;align-items:flex-end;justify-content:center}
        .cfd-print{appearance:none;border:1px solid rgba(0,0,0,.07);position:absolute;bottom:2cqw;left:50%;width:21cqw;height:30cqw;margin-left:-10.5cqw;border-radius:2.4cqw;padding:2.8cqw;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;transform-origin:50% 96%;cursor:pointer;box-shadow:0 2.2cqw 4.4cqw -1.4cqw rgba(0,0,0,.22);transition:transform var(--cfd-ms) var(--settle),z-index 0s}
        .cfd-print strong{font-size:2.8cqw;font-weight:660;letter-spacing:.1em}
        .cfd-dot{width:5.4cqw;height:5.4cqw;border-radius:50%}
        @media(prefers-reduced-motion:reduce){.rm-cfd *{transition:none!important}}
      `}</style>
      <div className="cfd-stage">
        {prints.map((p, i) => {
          const d = i - active;
          return (
            <button
              key={p.tag}
              type="button"
              className="cfd-print"
              aria-pressed={active === i}
              aria-label={`${lang === "zh" ? "相纸" : "Print"} ${p.tag}`}
              style={{
                background: p.bg,
                color: p.ink,
                zIndex: active === i ? 10 : 5 - Math.abs(d),
                transform: `translateX(${d * 8}cqw) translateY(${active === i ? -3 : 0}cqw) rotate(${d * angle}deg) scale(${active === i ? 1.08 : 0.94})`,
              }}
              onPointerEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <strong>{p.tag}</strong>
              <i
                className="cfd-dot"
                style={{ background: p.dot }}
                aria-hidden
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
