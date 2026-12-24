"use client";
import React, { useState } from "react";

export function StepperRollerDemo({
  lang = "zh",
  sceneId = "porcelain",
  duration = 300,
  elastic = 8,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  elastic?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));

  const [value, setValue] = useState(3);
  const [bump, setBump] = useState(0);
  const min = 0;
  const max = 9;

  const nudge = (d: number) => {
    setValue((v) => {
      const next = v + d;
      if (next < min || next > max) {
        setBump(d * elastic);
        window.setTimeout(() => setBump(0), 170);
        return v;
      }
      return next;
    });
  };

  return (
    <div className="rm-sr" data-dark={dark}>
      <style>{`
        .rm-sr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-sr[data-dark="true"],[data-theme="dark"] .rm-sr{background:#111112;color:#F4F4F5}
        .rm-sr *{box-sizing:border-box}
        .sr-pill{display:flex;align-items:center;gap:3cqw;padding:2.2cqw;border-radius:99px;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);transition:transform 220ms cubic-bezier(.34,1.56,.64,1)}
        .rm-sr[data-dark="true"] .sr-pill,[data-theme="dark"] .rm-sr .sr-pill{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}
        .sr-btn{appearance:none;border:0;width:12cqw;height:12cqw;border-radius:50%;background:rgba(128,128,128,.1);color:inherit;font:inherit;font-size:4.6cqw;font-weight:450;cursor:pointer;display:grid;place-items:center;transition:background-color 160ms ease,transform 120ms cubic-bezier(.22,1,.36,1),opacity 160ms ease}
        .sr-btn:hover{background:rgba(128,128,128,.18)}
        .sr-btn:active{transform:scale(.9)}
        .sr-btn[data-edge="true"]{opacity:.38}
        .sr-win{position:relative;width:14cqw;height:12cqw;overflow:hidden}
        .sr-strip{display:flex;flex-direction:column;align-items:center;transition:transform ${ms}ms cubic-bezier(.22,1,.36,1)}
        .sr-num{height:12cqw;line-height:12cqw;font-size:6.8cqw;font-weight:660;letter-spacing:-.02em}
        @media(prefers-reduced-motion:reduce){.rm-sr *{transition:none!important}}
      `}</style>

      <div
        className="sr-pill"
        style={{ transform: `translateX(${bump}px)` }}
      >
        <button
          type="button"
          className="sr-btn"
          data-edge={value <= min}
          aria-label={lang === "zh" ? "减少" : "Decrease"}
          onClick={() => nudge(-1)}
        >
          −
        </button>

        <div className="sr-win" aria-live="polite">
          <div
            className="sr-strip"
            style={{ transform: `translateY(${(-value * 12).toFixed(2)}cqw)` }}
          >
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} className="sr-num">
                {i}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="sr-btn"
          data-edge={value >= max}
          aria-label={lang === "zh" ? "增加" : "Increase"}
          onClick={() => nudge(1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
