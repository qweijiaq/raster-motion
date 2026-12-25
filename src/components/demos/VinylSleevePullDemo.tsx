"use client";
import React, { useState } from "react";

export function VinylSleevePullDemo({
  lang = "zh",
  sceneId = "light",
  duration = 560,
  travel = 36,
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
    : Math.max(180, Math.round(duration / speedScale));
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const t = open ? travel : hover ? 16 : 8;
  return (
    <div
      className="rm-vsp"
      data-craft="vinyl-sleeve-pull"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--vsp-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-vsp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-vsp[data-dark="true"],[data-theme="dark"] .rm-vsp{background:#111112;color:#F4F4F5}
        .rm-vsp *{box-sizing:border-box}
        .vsp-btn{appearance:none;border:0;background:transparent;padding:0;position:relative;width:36cqw;height:36cqw;cursor:pointer}
        .vsp-disc{position:absolute;inset:1.5cqw;border-radius:50%;background:radial-gradient(circle,#E0311F 0 18%,#18181B 18.5% 100%);box-shadow:0 2cqw 4cqw -1cqw rgba(0,0,0,.3);transition:transform var(--vsp-ms) var(--settle)}
        .vsp-disc::after{content:"";position:absolute;inset:15%;border-radius:50%;border:1px solid rgba(255,255,255,.1)}
        .vsp-sleeve{position:absolute;inset:0;border-radius:2cqw;background:#FFFFFF;color:#18181B;padding:3.8cqw;display:flex;flex-direction:column;justify-content:space-between;text-align:left;box-shadow:0 2.4cqw 4.8cqw -1.4cqw rgba(0,0,0,.18);transition:transform var(--vsp-ms) var(--settle)}
        .rm-vsp[data-dark="true"] .vsp-sleeve,[data-theme="dark"] .rm-vsp .vsp-sleeve{background:#1E1E20;color:#F4F4F5;border-color:rgba(255,255,255,.08)}
        .vsp-sleeve strong{font-size:3.36cqw;font-weight:680;letter-spacing:-.02em}
        .vsp-sleeve span{font-size:2.52cqw;opacity:.5;letter-spacing:.12em}
        @media(prefers-reduced-motion:reduce){.rm-vsp *{transition:none!important}}
      `}</style>
      <button
        type="button"
        className="vsp-btn"
        aria-pressed={open}
        aria-label={
          open
            ? lang === "zh"
              ? "收回唱片"
              : "Return record"
            : lang === "zh"
              ? "抽出唱片"
              : "Pull record"
        }
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className="vsp-disc"
          style={{
            transform: `translateX(${(t * 0.5).toFixed(1)}cqw) rotate(${t * 1.8}deg)`,
          }}
          aria-hidden
        />
        <span
          className="vsp-sleeve"
          style={{ transform: `translateX(${(-t * 0.5).toFixed(1)}cqw)` }}
        >
          <span>SIDE A · 33 RPM</span>
          <strong>{lang === "zh" ? "黑胶\n典藏" : "Vinyl\nStudy"}</strong>
        </span>
      </button>
    </div>
  );
}
