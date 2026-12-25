"use client";
import React, { useState } from "react";

export function ConnectionPillDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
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
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const pulseSec = (1.3 / Math.max(0.4, speed / 100)).toFixed(2);

  const [state, setState] = useState<"off" | "linking" | "live">("live");

  const meta =
    state === "off"
      ? { label: lang === "zh" ? "未连接" : "Offline", dot: "#A1A1AA" }
      : state === "linking"
        ? { label: lang === "zh" ? "正在连接…" : "Linking…", dot: "#F59E0B" }
        : {
            label: lang === "zh" ? "已连接 · 低延迟" : "Connected · 12 ms",
            dot: "#16A34A",
          };

  return (
    <div
      className="rm-cp"
      data-craft="connection-pill"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--cp-ms": `${ms}ms`,
          "--cp-p": `${pulseSec}s`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-cp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.4cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-cp[data-dark="true"],[data-theme="dark"] .rm-cp{background:#111112;color:#F4F4F5}
        .rm-cp *{box-sizing:border-box}
        .cp-pill{height:12.4cqw;padding:0 5.2cqw;border-radius:99px;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.12),0 .4cqw 1cqw rgba(0,0,0,.04);display:flex;align-items:center;gap:2.6cqw;font-size:3.36cqw;font-weight:620;transition:all var(--cp-ms) var(--settle)}
        .rm-cp[data-dark="true"] .cp-pill,[data-theme="dark"] .rm-cp .cp-pill{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .cp-dot-wrap{position:relative;width:2.8cqw;height:2.8cqw;display:grid;place-items:center}
        .cp-dot{width:2.2cqw;height:2.2cqw;border-radius:50%;transition:background-color var(--cp-ms) ease}
        .cp-ring{position:absolute;inset:-.9cqw;border-radius:50%;border:2px solid currentColor;opacity:0}
        .cp-pill[data-state="linking"] .cp-ring,.cp-pill[data-state="live"] .cp-ring{animation:cp-pulse var(--cp-p) ease-out infinite}
        @keyframes cp-pulse{0%{transform:scale(.6);opacity:.6}100%{transform:scale(1.65);opacity:0}}
        .cp-tabs{display:flex;gap:.8cqw;padding:.6cqw;border-radius:99px;background:rgba(128,128,128,.1)}
        .cp-tabs button{appearance:none;min-height:7.35cqw;border:0;background:transparent;color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2.1cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease}
        .cp-tabs button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-cp[data-dark="true"] .cp-tabs button[aria-pressed="true"],[data-theme="dark"] .rm-cp .cp-tabs button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-cp *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="cp-pill" data-state={state} aria-live="polite">
        <span className="cp-dot-wrap" style={{ color: meta.dot }}>
          <i className="cp-ring" />
          <i className="cp-dot" style={{ background: meta.dot }} />
        </span>
        <span>{meta.label}</span>
      </div>

      <div className="cp-tabs">
        {(
          [
            ["off", lang === "zh" ? "离线" : "Off"],
            ["linking", lang === "zh" ? "连接中" : "Linking"],
            ["live", lang === "zh" ? "在线" : "Live"],
          ] as const
        ).map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            aria-pressed={state === id}
            onClick={() => setState(id)}
          >
            {lbl}
          </button>
        ))}
      </div>
    </div>
  );
}
