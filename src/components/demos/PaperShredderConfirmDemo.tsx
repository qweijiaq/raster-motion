"use client";
import React, { useState } from "react";

export function PaperShredderConfirmDemo({
  lang = "zh",
  sceneId = "draft",
  duration = 640,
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
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(
        140,
        Math.round((duration * 100) / Math.max(50, speed) / speedScale),
      );
  const [gone, setGone] = useState(false);

  return (
    <div
      className="rm-psc"
      data-craft="paper-shredder-confirm"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--psc-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-psc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-psc{background:#111112;color:#F4F4F5}
        .rm-psc *{box-sizing:border-box}
        .psc-box{position:relative;width:54cqw;height:44cqw;display:flex;flex-direction:column;align-items:center;justify-content:center}
        .psc-doc{clip-path:inset(0 0 0% 0);width:40cqw;height:20cqw;background:#FFFFFF;border-radius:1.4cqw 1.4cqw 0 0;border:0;padding:3cqw;box-shadow:0 1cqw 2cqw rgba(0,0,0,.08);display:flex;flex-direction:column;gap:1.2cqw;transition:transform var(--psc-ms) cubic-bezier(.32,.72,0,1),opacity var(--psc-ms) ease}
        [data-theme="dark"] .psc-doc{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .psc-doc.is-gone{transform:translateY(20cqw);clip-path:inset(0 0 100% 0)}
        .psc-bar{height:.7cqw;border-radius:99px;background:rgba(128,128,128,.2)}
        .psc-slot{width:48cqw;height:5cqw;background:#18181B;border-radius:1.6cqw;z-index:3;display:flex;align-items:center;justify-content:center;box-shadow:0 1cqw 2cqw rgba(0,0,0,.22)}
        .psc-slit{width:38cqw;height:.7cqw;background:#09090B;border-radius:99px}
        .psc-strips{display:flex;gap:1.1cqw;height:16cqw;padding-top:.6cqw;overflow:hidden}
        .psc-strip{width:3.4cqw;height:100%;background:#FFFFFF;border:0;border-radius:0 0 .6cqw .6cqw;transform:translateY(-110%);opacity:0;transition:transform var(--psc-ms) var(--settle),opacity 200ms ease}
        [data-theme="dark"] .psc-strip{background:#27272A}
        .psc-strip.is-on{transform:translateY(0);opacity:1}
        .psc-btn{min-height:8cqw;appearance:none;border:0;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:650;padding:1cqw 2.6cqw;border-radius:2.35cqw;cursor:pointer;transition:transform 150ms var(--spring),background-color 180ms ease}
        .psc-btn.is-undo{background:#18181B}
        [data-theme="dark"] .psc-btn.is-undo{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-psc *{transition:none!important}}
      .psc-doc{transition:transform var(--psc-ms) linear,clip-path var(--psc-ms) linear}.psc-strips{overflow:hidden}.psc-strip{transform-origin:top center;transition-timing-function:cubic-bezier(.27,.1,.18,1)}.psc-btn.is-undo{color:var(--ink);background:var(--paper)}
[data-theme="dark"] .psc-slot{background:#4b4b50}
`}</style>
      <div className="psc-box">
        <div className={`psc-doc ${gone ? "is-gone" : ""}`}>
          <div style={{ fontSize: "2.83cqw", fontWeight: 650 }}>
            {sceneId === "secret"
              ? cn
                ? "过期密钥"
                : "Old Token"
              : cn
                ? "废弃草稿"
                : "Old Draft"}
          </div>
          <div className="psc-bar" style={{ width: "86%" }} />
          <div className="psc-bar" style={{ width: "60%" }} />
        </div>
        <div className="psc-slot">
          <div className="psc-slit" />
        </div>
        <div className="psc-strips" aria-hidden>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div
              key={i}
              className={`psc-strip ${gone ? "is-on" : ""}`}
              style={{
                transitionDelay: `${gone ? ms * (0.22 + i * 0.016) : ms * 0.015 * (9 - i)}ms`,
                height: `${68 + (i % 3) * 14}%`,
              }}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        className={`psc-btn ${gone ? "is-undo" : ""}`}
        onClick={() => setGone((v) => !v)}
      >
        {gone
          ? cn
            ? "已碎纸 · 恢复原件"
            : "Shredded · Restore"
          : cn
            ? "送入碎纸机销毁"
            : "Shred document"}
      </button>
    </div>
  );
}
