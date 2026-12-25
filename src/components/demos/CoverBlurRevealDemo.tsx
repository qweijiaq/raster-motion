"use client";
import React, { useEffect, useState } from "react";

export function CoverBlurRevealDemo({
  lang = "zh",
  sceneId = "light",
  duration = 520,
  blur = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  blur?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(180, Math.round(duration / speedScale));

  const [sharp, setSharp] = useState(true);

  useEffect(() => {
    if (sharp) return;
    const t = window.setTimeout(() => setSharp(true), 680);
    return () => window.clearTimeout(t);
  }, [sharp]);

  return (
    <div
      className="rm-cbr"
      data-craft="cover-blur-reveal"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-cbr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-cbr[data-dark="true"],[data-theme="dark"] .rm-cbr{background:#111112;color:#F4F4F5}
        .rm-cbr *{box-sizing:border-box}
        .cbr-frame{position:relative;width:58cqw;height:38cqw;border-radius:3.4cqw;overflow:hidden;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.18)}
        .cbr-art{width:100%;height:100%;padding:4cqw;background:#18181B;color:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;transition:filter ${ms}ms var(--settle),transform ${ms}ms var(--settle)}
        .cbr-circle{position:absolute;right:5cqw;top:50%;width:18cqw;height:18cqw;margin-top:-9cqw;border-radius:50%;background:#E0311F}
        .cbr-art strong{position:relative;z-index:2;font-size:4.6cqw;font-weight:680;letter-spacing:-.03em}
        .cbr-art span{position:relative;z-index:2;font-size:2.56cqw;letter-spacing:.14em;opacity:.6}
        .cbr-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.68cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-cbr *{transition:none!important}}
      `}</style>

      <div className="cbr-frame">
        <div
          className="cbr-art"
          style={{
            filter: sharp ? "blur(0px)" : `blur(${blur}px)`,
            transform: sharp ? "scale(1)" : "scale(1.08)",
          }}
        >
          <span>EDITION · 2026</span>
          <i className="cbr-circle" aria-hidden />
          <strong>{lang === "zh" ? "渐清显现" : "Blur Reveal"}</strong>
        </div>
      </div>

      <button type="button" className="cbr-btn" onClick={() => setSharp(false)}>
        {sharp
          ? lang === "zh"
            ? "重播显现"
            : "Replay Reveal"
          : lang === "zh"
            ? "聚焦中…"
            : "Focusing…"}
      </button>
    </div>
  );
}
