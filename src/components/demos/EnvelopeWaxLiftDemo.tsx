"use client";
import React, { useState } from "react";

export function EnvelopeWaxLiftDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 480,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ms = reducedMotion ? 0 : Math.max(150, Math.round(duration / speedScale));

  return (
    <div
      className="rm-ewl"
      data-craft="envelope-wax-lift"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-ewl{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;perspective:900px}
        :is([data-theme='dark'] .rm-ewl,.rm-ewl[data-dark='true']){background:#111113;color:#F4F4F5}
        .ewl-scene{position:relative;width:54cqw;height:33cqw;margin-top:4cqw}
        .ewl-back{position:absolute;inset:0;border-radius:1.6cqw;background:#dedad2;box-shadow:0 18px 36px -18px rgba(0,0,0,.28),inset 0 0 0 1px rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-ewl,.rm-ewl[data-dark='true']) .ewl-back{background:#232328;box-shadow:0 20px 40px -18px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.1)}
        .ewl-card{position:absolute;left:4cqw;right:4cqw;top:2.4cqw;bottom:2.4cqw;border-radius:1.2cqw;background:#fff;color:#18181B;padding:2.8cqw 3.2cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 10px 22px -12px rgba(0,0,0,.2),inset 0 0 0 1px rgba(24,24,27,.08);z-index:2;transition:transform var(--ms) cubic-bezier(.22,1,.36,1) var(--delay,0ms)}
        :is([data-theme='dark'] .rm-ewl,.rm-ewl[data-dark='true']) .ewl-card{background:#1A1A1E;color:#F4F4F5;box-shadow:0 12px 24px -12px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.12)}
        .ewl-card small{font:650 1.35cqw ui-monospace,monospace;letter-spacing:.1em;color:#E0311F}
        .ewl-card strong{font-size:2.6cqw;letter-spacing:-.02em}
        .ewl-card span{font:500 1.55cqw ui-monospace,monospace;color:#71717A}
        .ewl-pocket{position:absolute;inset:0;border-radius:1.6cqw;z-index:3;pointer-events:none;background:linear-gradient(150deg,#ece8e0 0%,#e2ddd3 100%);clip-path:polygon(0 0,50% 56%,100% 0,100% 100%,0 100%);box-shadow:inset 0 0 0 1px rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-ewl,.rm-ewl[data-dark='true']) .ewl-pocket{background:linear-gradient(150deg,#2d2d34 0%,#242429 100%)}
        .ewl-flap{position:absolute;left:0;right:0;top:0;height:60%;transform-origin:50% 0%;transform-style:preserve-3d;z-index:4;transition:transform var(--ms) cubic-bezier(.22,1,.36,1);pointer-events:none}
        .ewl-flap-face{position:absolute;inset:0;background:linear-gradient(180deg,#f2efe9 0%,#e5e0d7 100%);clip-path:polygon(0 0,100% 0,50% 100%);border-radius:1.6cqw 1.6cqw 0 0;filter:drop-shadow(0 6px 10px rgba(0,0,0,.1))}
        :is([data-theme='dark'] .rm-ewl,.rm-ewl[data-dark='true']) .ewl-flap-face{background:linear-gradient(180deg,#34343c 0%,#28282f 100%)}
        .ewl-seal{position:absolute;left:50%;top:55%;transform:translate(-50%,-50%);appearance:none;border:0;width:9.2cqw;height:9.2cqw;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f15a4a,#c82615 72%,#8f180b);color:#fff;font:800 2cqw ui-monospace,monospace;letter-spacing:.04em;cursor:pointer;z-index:5;box-shadow:0 8px 18px -6px rgba(200,38,21,.65),inset 0 2px 3px rgba(255,255,255,.35),inset 0 -3px 6px rgba(0,0,0,.28);transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1),opacity var(--ms) ease}
        .ewl-seal:hover{transform:translate(-50%,-50%) scale(1.06)}
        .ewl-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.05cqw 3.2cqw;border-radius:99px;font-size:1.95cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease}
        :is([data-theme='dark'] .rm-ewl,.rm-ewl[data-dark='true']) .ewl-btn{background:#F4F4F5;color:#111113}
        .ewl-btn:active{transform:scale(.95)}
      `}</style>

      <div className="ewl-scene">
        <div className="ewl-back" />
        <div
          className="ewl-card"
          style={
            {
              transform: open ? "translateY(-13cqw)" : "translateY(0)",
              "--delay": open ? `${Math.round(ms * 0.25)}ms` : "0ms",
            } as React.CSSProperties
          }
        >
          <small>INVITATION · NO.014</small>
          <strong>{lang === "zh" ? "瑞士排版展 · 开幕夜" : "Swiss Type Night"}</strong>
          <span>ZÜRICH · 19:30</span>
        </div>
        <div className="ewl-pocket" aria-hidden />
        <div
          className="ewl-flap"
          style={{
            transform: open ? "rotateX(172deg)" : "rotateX(0deg)",
            zIndex: open ? 1 : 4,
          }}
          aria-hidden
        >
          <div className="ewl-flap-face" />
        </div>
        <button
          type="button"
          className="ewl-seal"
          onClick={() => setOpen((v) => !v)}
          style={{
            transform: open
              ? "translate(-50%,-115%) scale(.58)"
              : "translate(-50%,-50%) scale(1)",
            opacity: open ? 0 : 1,
          }}
          aria-label={lang === "zh" ? "启封火漆印章" : "Break wax seal"}
        >
          RM
        </button>
      </div>

      <button type="button" className="ewl-btn" onClick={() => setOpen((v) => !v)}>
        {open
          ? lang === "zh"
            ? "重新缄封"
            : "Seal envelope"
          : lang === "zh"
            ? "启封取出邀请函"
            : "Open envelope"}
      </button>
    </div>
  );
}
