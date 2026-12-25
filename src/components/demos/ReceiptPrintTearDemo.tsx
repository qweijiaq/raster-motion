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
  feed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [out, setOut] = useState(true);
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));
  return (
    <div
      className="rm-rpt"
      data-craft="receipt-print-tear"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-rpt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-rpt,.rm-rpt[data-dark='true']){background:#111112}.rpt-slot{width:38cqw;height:2.4cqw;background:#18181B;border-radius:99px;position:relative;z-index:2}.rpt-mask{width:32cqw;height:25cqw;overflow:hidden;margin-top:-4.6cqw}.rpt-paper{background:#fff;color:#18181B;padding:3cqw 3.4cqw;border-radius:0 0 1cqw 1cqw;box-shadow:0 8px 18px -10px rgba(0,0,0,.18);font:600 1.9cqw/1.7 ui-monospace,monospace;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.rpt-paper div{display:flex;justify-content:space-between}.rpt-btn{appearance:none;border:0;background:#E0311F;color:#fff;padding:1.1cqw 3.2cqw;border-radius:99px;font-size:2.1cqw;font-weight:620;cursor:pointer}"
        }
      </style>
      <div className="rpt-slot" />
      <div className="rpt-mask">
        <div
          className="rpt-paper"
          style={{ transform: out ? "translateY(0)" : "translateY(-102%)" }}
        >
          <div>
            <span>ITEM</span>
            <span>NO.346</span>
          </div>
          <div>
            <span>EDITION</span>
            <span>SWISS</span>
          </div>
          <div style={{ color: "#E0311F" }}>
            <span>TOTAL</span>
            <span>¥48.00</span>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="rpt-btn"
        onClick={() => setOut((v) => !v)}
      >
        {lang === "zh"
          ? out
            ? "撕下小票"
            : "打印凭条"
          : out
            ? "Tear"
            : "Print"}
      </button>
    </div>
  );
}
