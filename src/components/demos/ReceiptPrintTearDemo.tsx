"use client";
import React, { useRef, useState } from "react";

export function ReceiptPrintTearDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 460,
  feed = 24,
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
  const [pullY, setPullY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startYRef = useRef(0);
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));

  const translate = out ? `${pullY}px` : "-104%";

  return (
    <div
      className="rm-rpt"
      data-craft="receipt-print-tear"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms", "--feed": feed + "px" } as React.CSSProperties}
    >
      <style>
        {`.rm-rpt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-rpt,.rm-rpt[data-dark='true']){background:#111112}.rpt-slot{width:40cqw;height:2.4cqw;background:#18181B;border-radius:99px;position:relative;z-index:2}.rpt-mask{width:34cqw;height:27cqw;overflow:hidden;margin-top:-4.6cqw}.rpt-paper{background:#fff;color:#18181B;padding:3.2cqw 3.4cqw 4.6cqw;box-shadow:0 10px 22px -12px rgba(0,0,0,.22);font:600 1.9cqw/1.75 ui-monospace,monospace;font-variant-numeric:tabular-nums;cursor:grab;touch-action:none;clip-path:polygon(0 0,100% 0,100% 90%,92% 100%,84% 90%,76% 100%,68% 90%,60% 100%,52% 90%,44% 100%,36% 90%,28% 100%,20% 90%,12% 100%,4% 90%,0 100%);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}.rpt-paper.is-drag{cursor:grabbing;transition:none}.rpt-paper div{display:flex;justify-content:space-between}.rpt-btn{appearance:none;border:0;background:#E0311F;color:#fff;padding:1.1cqw 3.2cqw;border-radius:99px;font-size:2.1cqw;font-weight:620;cursor:pointer}`}
      </style>
      <div className="rpt-slot" />
      <div className="rpt-mask">
        <div
          className={"rpt-paper" + (dragging ? " is-drag" : "")}
          style={{
            transform: `translateY(${translate})`,
            opacity: out ? Math.max(0.35, 1 - pullY / 110) : 0,
          }}
          onPointerDown={(e) => {
            if (!out) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            startYRef.current = e.clientY;
            setDragging(true);
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            const dy = Math.max(0, Math.min(80, e.clientY - startYRef.current));
            setPullY(dy);
          }}
          onPointerUp={() => {
            if (!dragging) return;
            setDragging(false);
            if (pullY > 36) setOut(false);
            setPullY(0);
          }}
          onPointerCancel={() => {
            setDragging(false);
            setPullY(0);
          }}
        >
          <div><span>ITEM</span><span>NO.346</span></div>
          <div><span>EDITION</span><span>SWISS</span></div>
          <div style={{ color: "#E0311F" }}><span>TOTAL</span><span>¥48.00</span></div>
        </div>
      </div>
      <button type="button" className="rpt-btn" onClick={() => setOut((v) => !v)}>
        {lang === "zh" ? (out ? "撕下小票" : "打印凭条") : out ? "Tear" : "Print"}
      </button>
    </div>
  );
}
