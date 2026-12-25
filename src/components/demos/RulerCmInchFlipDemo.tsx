"use client";
import React, { useRef, useState } from "react";

export function RulerCmInchFlipDemo({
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
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const [ratio, setRatio] = useState(0.62);
  const [dragging, setDragging] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));

  const cmVal = ratio * 15;
  const inVal = cmVal / 2.54;
  const isInch = unit === "in";

  function updateFromPointer(e: React.PointerEvent<HTMLDivElement>) {
    const el = barRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const usable = r.width * 0.88;
    const left = r.left + r.width * 0.06;
    const next = Math.max(0.04, Math.min(1, (e.clientX - left) / usable));
    setRatio(next);
  }

  return (
    <div
      className="rm-rcf"
      data-craft="ruler-cm-inch-flip"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-rcf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;perspective:900px}
        :is([data-theme='dark'] .rm-rcf,.rm-rcf[data-dark='true']){background:#111113;color:#F4F4F5}
        .rcf-readout{display:flex;align-items:baseline;gap:2.6cqw}
        .rcf-readout b{font:700 5.4cqw/1 ui-monospace,monospace;letter-spacing:-.04em;color:#E0311F}
        .rcf-readout small{font:600 2cqw ui-monospace,monospace;color:#71717A}
        .rcf-stage{position:relative;width:72cqw;height:18cqw;cursor:ew-resize;touch-action:none}
        .rcf-card{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .rcf-card.is-flip{transform:rotateX(180deg)}
        .rcf-face{position:absolute;inset:0;border-radius:1.4cqw;backface-visibility:hidden;padding:0 4.3cqw;display:flex;align-items:flex-end;justify-content:space-between;overflow:hidden;box-shadow:0 16px 30px -18px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.55)}
        .rcf-front{background:linear-gradient(180deg,#f7f7f8 0%,#e4e4e7 100%);color:#18181B;border:1px solid rgba(24,24,27,.14)}
        :is([data-theme='dark'] .rm-rcf,.rm-rcf[data-dark='true']) .rcf-front{background:linear-gradient(180deg,#2c2c31 0%,#1f1f24 100%);color:#F4F4F5;border-color:rgba(255,255,255,.14)}
        .rcf-back{background:linear-gradient(180deg,#1f1f23 0%,#121215 100%);color:#F4F4F5;border:1px solid rgba(255,255,255,.16);transform:rotateX(180deg)}
        .rcf-unit{position:absolute;top:1.8cqw;right:2.6cqw;font:700 1.6cqw ui-monospace,monospace;letter-spacing:.1em;opacity:.65}
        .rcf-tick{position:relative;width:1px;background:currentColor;display:flex;flex-direction:column;align-items:center}
        .rcf-tick span{position:absolute;top:-2.8cqw;font:600 1.45cqw ui-monospace,monospace;opacity:.75}
        .rcf-pin{position:absolute;top:-1.4cqw;bottom:-1.4cqw;width:2px;background:#E0311F;transform:translateX(-50%);pointer-events:none;z-index:4}
        .rcf-pin::before{content:"";position:absolute;top:-1.1cqw;left:50%;transform:translateX(-50%);width:2.2cqw;height:2.2cqw;border-radius:50%;background:#E0311F;box-shadow:0 2px 8px rgba(224,49,31,.45)}
        .rcf-row{display:flex;gap:1.8cqw;align-items:center}
        .rcf-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.05cqw 3cqw;border-radius:99px;font-size:1.95cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease}
        :is([data-theme='dark'] .rm-rcf,.rm-rcf[data-dark='true']) .rcf-btn{background:#F4F4F5;color:#111113}
        .rcf-btn:active{transform:scale(.95)}
        .rcf-hint{font-size:1.7cqw;color:#71717A}
      `}</style>

      <div className="rcf-readout">
        <b>{isInch ? `${inVal.toFixed(2)} in` : `${cmVal.toFixed(1)} cm`}</b>
        <small>≈ {isInch ? `${cmVal.toFixed(1)} cm` : `${inVal.toFixed(2)} in`}</small>
      </div>

      <div
        ref={barRef}
        className="rcf-stage"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          updateFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromPointer(e);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <div className={"rcf-card" + (isInch ? " is-flip" : "")}>
          <div className="rcf-face rcf-front">
            <span className="rcf-unit">CM · METRIC</span>
            {Array.from({ length: 16 }, (_, i) => (
              <i
                key={i}
                className="rcf-tick"
                style={{
                  height: i % 5 === 0 ? "8.2cqw" : "4.8cqw",
                  opacity: i % 5 === 0 ? 1 : 0.48,
                }}
              >
                {i % 5 === 0 && <span>{i}</span>}
              </i>
            ))}
          </div>
          <div className="rcf-face rcf-back">
            <span className="rcf-unit">INCH · IMPERIAL</span>
            {Array.from({ length: 13 }, (_, i) => (
              <i
                key={i}
                className="rcf-tick"
                style={{
                  height: i % 2 === 0 ? "8.4cqw" : "4.6cqw",
                  opacity: i % 2 === 0 ? 1 : 0.5,
                }}
              >
                {i % 2 === 0 && <span>{i / 2}</span>}
              </i>
            ))}
          </div>
        </div>
        <i
          className="rcf-pin"
          style={{ left: `${6 + ratio * 88}%` }}
          aria-hidden
        />
      </div>

      <div className="rcf-row">
        <button
          type="button"
          className="rcf-btn"
          onClick={() => setUnit((u) => (u === "cm" ? "in" : "cm"))}
        >
          {lang === "zh"
            ? isInch
              ? "翻转至厘米 (cm)"
              : "翻转至英寸 (in)"
            : isInch
              ? "Flip to cm"
              : "Flip to inch"}
        </button>
        <span className="rcf-hint">{lang === "zh" ? "拖拽红线测量" : "Drag to measure"}</span>
      </div>
    </div>
  );
}
