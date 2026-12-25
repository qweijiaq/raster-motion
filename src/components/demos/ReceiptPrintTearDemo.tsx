"use client";
import React, { useState } from "react";

export function ReceiptPrintTearDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 460,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [stage, setStage] = useState<"printed" | "torn">("printed");
  const ms = reducedMotion ? 0 : Math.max(150, Math.round(duration / speedScale));
  const torn = stage === "torn";

  return (
    <div
      className="rm-rpt"
      data-craft="receipt-print-tear"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-rpt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-rpt,.rm-rpt[data-dark='true']){background:#111113;color:#F4F4F5}
        .rpt-printer{position:relative;width:46cqw;display:flex;flex-direction:column;align-items:center}
        .rpt-slot{width:100%;height:3.6cqw;border-radius:1.4cqw;background:linear-gradient(180deg,#27272a,#111113);box-shadow:0 8px 18px -8px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.18);display:grid;place-items:center;z-index:3}
        .rpt-slot i{width:84%;height:4px;border-radius:99px;background:#000}
        .rpt-paper{width:82%;background:#fffdf9;color:#18181B;padding:3cqw 3.2cqw 2.6cqw;border-radius:0 0 .8cqw .8cqw;box-shadow:0 16px 32px -18px rgba(0,0,0,.28),inset 0 0 0 1px rgba(24,24,27,.08);margin-top:-1cqw;display:grid;gap:1.2cqw;font:500 1.65cqw ui-monospace,monospace;transform-origin:15% 0%;transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}
        :is([data-theme='dark'] .rm-rpt,.rm-rpt[data-dark='true']) .rpt-paper{background:#1F1F24;color:#F4F4F5;box-shadow:0 18px 34px -18px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.12)}
        .rpt-paper.is-torn{transform:translate(4cqw,6cqw) rotate(9deg);opacity:.28}
        .rpt-head{display:flex;justify-content:space-between;border-bottom:1px dashed rgba(120,120,128,.45);padding-bottom:1cqw;font-weight:700}
        .rpt-row{display:flex;justify-content:space-between;opacity:.85}
        .rpt-total{display:flex;justify-content:space-between;border-top:1px dashed rgba(120,120,128,.45);padding-top:1cqw;font-weight:750;color:#E0311F;font-size:2cqw}
        .rpt-zig{height:1.2cqw;margin:1cqw -3.2cqw -2.6cqw;background:radial-gradient(circle at 1.2cqw 1.2cqw,transparent .9cqw,#F4F4F5 .95cqw);background-size:2.4cqw 1.2cqw}
        :is([data-theme='dark'] .rm-rpt,.rm-rpt[data-dark='true']) .rpt-zig{background:radial-gradient(circle at 1.2cqw 1.2cqw,transparent .9cqw,#111113 .95cqw);background-size:2.4cqw 1.2cqw}
        .rpt-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.05cqw 3.2cqw;border-radius:99px;font-size:1.9cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease}
        :is([data-theme='dark'] .rm-rpt,.rm-rpt[data-dark='true']) .rpt-btn{background:#F4F4F5;color:#111113}
        .rpt-btn:active{transform:scale(.95)}
      `}</style>

      <div className="rpt-printer">
        <div className="rpt-slot"><i /></div>
        <article className={"rpt-paper" + (torn ? " is-torn" : "")}>
          <div className="rpt-head">
            <span>RASTER LAB</span>
            <span>#0418</span>
          </div>
          <div className="rpt-row"><span>01 · Grid Sheet</span><span>¥ 48</span></div>
          <div className="rpt-row"><span>02 · Type Proof</span><span>¥ 32</span></div>
          <div className="rpt-row"><span>03 · Swiss Ink</span><span>¥ 64</span></div>
          <div className="rpt-total"><span>TOTAL</span><span>¥ 144</span></div>
          <div className="rpt-zig" aria-hidden />
        </article>
      </div>

      <button
        type="button"
        className="rpt-btn"
        onClick={() => setStage((s) => (s === "printed" ? "torn" : "printed"))}
      >
        {torn
          ? lang === "zh"
            ? "重新打印小票"
            : "Print receipt"
          : lang === "zh"
            ? "沿齿线撕下 ↗"
            : "Tear off ↗"}
      </button>
    </div>
  );
}
