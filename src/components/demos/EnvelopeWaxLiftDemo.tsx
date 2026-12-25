"use client";
import React, { useState } from "react";
export function EnvelopeWaxLiftDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 480,
  lift = 26,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ms = reducedMotion
    ? 0
    : Math.max(160, Math.round(duration / speedScale));
  return (
    <div
      className="rm-ewl"
      data-craft="envelope-wax-lift"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-ewl{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-ewl,.rm-ewl[data-dark='true']){background:#111112;color:#F4F4F5}.ewl-box{appearance:none;border:0;background:transparent;padding:0;font:inherit;color:inherit;position:relative;width:44cqw;height:28cqw;background:#E4E4E7;border-radius:1.4cqw;cursor:pointer;box-shadow:0 12px 24px -14px rgba(0,0,0,.2)}.ewl-letter{position:absolute;left:4cqw;right:4cqw;bottom:2cqw;height:24cqw;background:#fff;border-radius:1cqw;padding:3cqw;font-size:2.1cqw;font-weight:620;color:#18181B;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.ewl-front{position:absolute;inset:0;background:linear-gradient(150deg,#D4D4D8,#E4E4E7);clip-path:polygon(0 0,50% 56%,100% 0,100% 100%,0 100%);border-radius:1.4cqw;z-index:2}.ewl-seal{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:6.8cqw;height:6.8cqw;border-radius:50%;background:#E0311F;color:#fff;font-size:1.8cqw;font-weight:700;display:grid;place-items:center;z-index:3;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.ewl-hint{font-size:2.1cqw;opacity:.65}"
        }
      </style>
      <button
        type="button"
        aria-expanded={open}
        aria-label={lang === "zh" ? "展览邀请函" : "Exhibition invitation"}
        className="ewl-box"
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className="ewl-letter"
          style={{
            transform: open
              ? `translateY(-${lift * 0.42}cqw)`
              : "translateY(0)",
          }}
        >
          {lang === "zh" ? "展览邀请函 · A 馆" : "Invitation · Hall A"}
        </span>
        <span className="ewl-front" />
        <span
          className="ewl-seal"
          style={{
            transform: open
              ? "translate(-50%,-50%) scale(.72)"
              : "translate(-50%,-50%) scale(1)",
          }}
        >
          {open ? "收" : "启"}
        </span>
      </button>
      <span className="ewl-hint">
        {lang === "zh"
          ? open
            ? "点击封口收回信纸"
            : "点击朱红封口启封"
          : open
            ? "Tap to close"
            : "Tap seal to open"}
      </span>
    </div>
  );
}
