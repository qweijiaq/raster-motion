"use client";
import React, { useState } from "react";
export function DialSafeTumblerDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 340,
  deg = 45,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  deg?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [step, setStep] = useState(0);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const num = (step % 8) * 10;
  return (
    <div
      className="rm-dst"
      data-craft="dial-safe-tumbler"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-dst{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-dst,.rm-dst[data-dark='true']){background:#111112;color:#F4F4F5}.dst-mark{width:1cqw;height:3.6cqw;background:#E0311F;border-radius:99px}.dst-dial{appearance:none;border:0;width:28cqw;height:28cqw;border-radius:50%;background:#18181B;color:#fff;position:relative;cursor:pointer;transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1);box-shadow:0 16px 32px -14px rgba(0,0,0,.4)}.dst-dial i{position:absolute;left:50%;top:2.8cqw;width:1.4cqw;height:5.5cqw;margin-left:-.7cqw;border-radius:99px;background:#E0311F}.dst-read{font:700 3.2cqw ui-monospace,monospace}"
        }
      </style>
      <div className="dst-mark" />
      <button
        type="button"
        className="dst-dial"
        style={{ transform: `rotate(${step * deg}deg)` }}
        onClick={() => setStep((s) => s + 1)}
        aria-label="Turn dial"
      >
        <i />
      </button>
      <div className="dst-read">{String(num).padStart(2, "0")}</div>
    </div>
  );
}
