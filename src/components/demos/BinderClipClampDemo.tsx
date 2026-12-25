"use client";
import React, { useState } from "react";

export function BinderClipClampDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 340,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [clamped, setClamped] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));

  return (
    <div
      className="rm-bcc"
      data-craft="binder-clip-clamp"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-bcc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.4cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-bcc,.rm-bcc[data-dark='true']){background:#111113;color:#F4F4F5}
        .bcc-scene{position:relative;width:48cqw;height:36cqw;display:flex;justify-content:center;align-items:flex-end}
        .bcc-wire{position:absolute;top:0;left:50%;transform:translateX(-50%);width:12cqw;height:14cqw;border:2.5px solid #52525B;border-bottom:0;border-radius:6cqw 6cqw 0 0;transform-origin:50% 100%;transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1)}
        .bcc-clip{position:absolute;top:7cqw;left:50%;transform:translateX(-50%);appearance:none;border:0;width:16cqw;height:8.5cqw;border-radius:1.2cqw;background:linear-gradient(180deg,#27272a,#111113);color:#fff;cursor:pointer;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 10px 20px -10px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.22);transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1)}
        .bcc-clip i{width:6cqw;height:3px;border-radius:99px;background:#E0311F;transition:opacity var(--ms) ease}
        .bcc-paper{position:absolute;bottom:0;width:44cqw;height:26cqw;border-radius:1.4cqw;background:#fff;color:#18181B;padding:3cqw 3.2cqw;box-shadow:0 12px 24px -16px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);transform-origin:50% 10%;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-bcc,.rm-bcc[data-dark='true']) .bcc-paper{background:#1A1A1E;color:#F4F4F5;box-shadow:0 14px 28px -16px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.1)}
        .bcc-paper.p1{z-index:1;background:#eae8e3}
        .bcc-paper.p2{z-index:2;background:#f3f1ec}
        :is([data-theme='dark'] .rm-bcc,.rm-bcc[data-dark='true']) .bcc-paper.p1{background:#141417}
        :is([data-theme='dark'] .rm-bcc,.rm-bcc[data-dark='true']) .bcc-paper.p2{background:#17171b}
        .bcc-paper.p3{z-index:3;display:flex;flex-direction:column;justify-content:space-between}
        .bcc-paper small{font:650 1.4cqw ui-monospace,monospace;letter-spacing:.08em;color:#E0311F}
        .bcc-paper strong{font-size:2.4cqw;letter-spacing:-.02em}
        .bcc-lines{display:grid;gap:1cqw}
        .bcc-lines span{height:.8cqw;border-radius:99px;background:rgba(24,24,27,.12)}
        :is([data-theme='dark'] .rm-bcc,.rm-bcc[data-dark='true']) .bcc-lines span{background:rgba(255,255,255,.14)}
        .bcc-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.05cqw 3.2cqw;border-radius:99px;font-size:1.9cqw;font-weight:620;cursor:pointer;transition:background var(--ms) ease,transform 160ms ease}
        :is([data-theme='dark'] .rm-bcc,.rm-bcc[data-dark='true']) .bcc-btn{background:#F4F4F5;color:#111113}
        .bcc-btn[aria-pressed='true']{background:#E0311F;color:#fff}
        .bcc-btn:active{transform:scale(.95)}
      `}</style>

      <div className="bcc-scene">
        <i
          className="bcc-wire"
          style={{ transform: clamped ? "translateX(-50%) scaleY(1)" : "translateX(-50%) rotate(-18deg) scaleY(1.12)" }}
          aria-hidden
        />
        <button
          type="button"
          className="bcc-clip"
          onClick={() => setClamped((v) => !v)}
          style={{ transform: clamped ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(-2.4cqw)" }}
          aria-label={lang === "zh" ? "夹紧或松开长尾夹" : "Toggle binder clip"}
        >
          <i style={{ opacity: clamped ? 1 : 0.35 }} />
        </button>

        <div
          className="bcc-paper p1"
          style={{ transform: clamped ? "rotate(0deg)" : "rotate(-8deg) translate(-2.6cqw,1.2cqw)" }}
        />
        <div
          className="bcc-paper p2"
          style={{ transform: clamped ? "rotate(0deg)" : "rotate(7deg) translate(2.8cqw,0.6cqw)" }}
        />
        <div
          className="bcc-paper p3"
          style={{ transform: clamped ? "rotate(0deg)" : "rotate(-1.8deg) translateY(1cqw)" }}
        >
          <small>{clamped ? "LOCKED · 03 SHEETS" : "LOOSE · DRAFT"}</small>
          <strong>{lang === "zh" ? "校样装订叠" : "Proof Bundle"}</strong>
          <div className="bcc-lines" aria-hidden>
            <span style={{ width: "92%" }} />
            <span style={{ width: "74%" }} />
            <span style={{ width: "58%" }} />
          </div>
        </div>
      </div>

      <button
        type="button"
        className="bcc-btn"
        aria-pressed={clamped}
        onClick={() => setClamped((v) => !v)}
      >
        {clamped
          ? lang === "zh"
            ? "松开长尾夹"
            : "Unclamp"
          : lang === "zh"
            ? "夹紧对齐纸叠"
            : "Clamp sheets"}
      </button>
    </div>
  );
}
