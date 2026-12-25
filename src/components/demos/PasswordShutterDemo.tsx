"use client";
import React, { useState } from "react";

const SECRET = "849220260417";

export function PasswordShutterDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  stagger = 22,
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

  const [visible, setVisible] = useState(false);

  return (
    <div
      className="rm-ps2"
      data-craft="password-shutter"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--ps2-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-ps2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ps2[data-dark="true"],[data-theme="dark"] .rm-ps2{background:#111112;color:#F4F4F5}
        .rm-ps2 *{box-sizing:border-box}
        .ps2-card{width:66cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.2cqw 4.4cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;gap:2.6cqw}
        .rm-ps2[data-dark="true"] .ps2-card,[data-theme="dark"] .rm-ps2 .ps2-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .ps2-label{font-size:2.64cqw;font-weight:580;opacity:.68;letter-spacing:.08em;text-transform:uppercase}
        .ps2-field{display:flex;align-items:center;justify-content:space-between;background:rgba(128,128,128,.08);border-radius:2.2cqw;padding:2.2cqw 2.4cqw 2.2cqw 3.2cqw}
        .ps2-chars{display:flex;align-items:center;gap:.35cqw;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:3.36cqw;font-weight:620}
        .ps2-slot{position:relative;width:2.35cqw;height:3.8cqw;display:grid;place-items:center}
        .ps2-slot[data-gap="true"]{margin-left:1.9cqw}
        .ps2-char,.ps2-dot{position:absolute;transition:transform var(--ps2-ms) var(--settle),opacity calc(var(--ps2-ms) * .7) ease}
        .ps2-dot{width:1.45cqw;height:1.45cqw;border-radius:50%;background:currentColor}
        .ps2-card[data-show="false"] .ps2-char{opacity:0;transform:translateY(.9cqw) scale(.7)}
        .ps2-card[data-show="true"] .ps2-dot{opacity:0;transform:scale(.2)}
        .ps2-eye{appearance:none;border:0;width:7.2cqw;height:7.2cqw;border-radius:50%;background:#FFFFFF;color:#18181B;display:grid;place-items:center;cursor:pointer;box-shadow:0 .6cqw 1.6cqw rgba(0,0,0,.1);transition:transform 140ms var(--settle),background-color 180ms ease,color 180ms ease}
        .rm-ps2[data-dark="true"] .ps2-eye,[data-theme="dark"] .rm-ps2 .ps2-eye{background:#27272A;color:#F4F4F5}
        .ps2-card[data-show="true"] .ps2-eye{background:#E0311F;color:#FFFFFF}
        .ps2-eye:active{transform:scale(.9)}
        .ps2-slash{transition:stroke-dashoffset var(--ps2-ms) var(--settle)}
        @media(prefers-reduced-motion:reduce){.rm-ps2 *{transition:none!important}}
      `}</style>

      <div className="ps2-card" data-show={visible}>
        <span className="ps2-label">
          {lang === "zh" ? "访问令牌 · 每 4 位分段" : "ACCESS TOKEN"}
        </span>

        <div className="ps2-field">
          <div
            className="ps2-chars"
            aria-label={visible ? SECRET : "Hidden token"}
          >
            {SECRET.split("").map((ch, i) => (
              <span key={i} className="ps2-slot" data-gap={i === 4 || i === 8}>
                <span
                  className="ps2-dot"
                  style={{ transitionDelay: `${i * stg}ms` }}
                  aria-hidden
                />
                <span
                  className="ps2-char"
                  style={{ transitionDelay: `${i * stg}ms` }}
                >
                  {ch}
                </span>
              </span>
            ))}
          </div>

          <button
            type="button"
            className="ps2-eye"
            aria-pressed={visible}
            aria-label={
              visible
                ? lang === "zh"
                  ? "隐藏令牌"
                  : "Hide token"
                : lang === "zh"
                  ? "显示令牌"
                  : "Show token"
            }
            onClick={() => setVisible((v) => !v)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M2 10s3.2-5 8-5 8 5 8 5-3.2 5-8 5-8-5-8-5z" />
              <circle cx="10" cy="10" r="2.2" />
              <line
                className="ps2-slash"
                x1="3"
                y1="17"
                x2="17"
                y2="3"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={visible ? 1 : 0}
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
