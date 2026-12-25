"use client";
import React, { useState } from "react";
export function InkRollerCoatDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 500,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  sweep?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [on, setOn] = useState(true);
  const ms = reducedMotion
    ? 0
    : Math.max(160, Math.round(duration / speedScale));
  return (
    <div
      className="rm-irc"
      data-craft="ink-roller-coat"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-irc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-irc,.rm-irc[data-dark='true']){background:#111112}.irc-plate{position:relative;width:54cqw;height:20cqw;border-radius:1.4cqw;background:#fff;color:#18181B;display:grid;place-items:center;font-size:6cqw;font-weight:750;overflow:hidden;box-shadow:0 10px 24px -14px rgba(0,0,0,.18)}.irc-over{position:absolute;inset:0;background:#E0311F;color:#fff;display:grid;place-items:center;transition:clip-path var(--ms) cubic-bezier(.22,1,.36,1)}.irc-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.1cqw 3.2cqw;border-radius:99px;font-size:2.1cqw;font-weight:620;cursor:pointer}"
        }
      </style>
      <div className="irc-plate">
        <span>SWISS</span>
        <div
          className="irc-over"
          style={{ clipPath: on ? "inset(0 0 0 0)" : "inset(0 100% 0 0)" }}
        >
          <span>SWISS</span>
        </div>
      </div>
      <button
        type="button"
        className="irc-btn"
        onClick={() => setOn((v) => !v)}
      >
        {lang === "zh"
          ? on
            ? "擦除油墨"
            : "滚涂显字"
          : on
            ? "Clear"
            : "Roll ink"}
      </button>
    </div>
  );
}
