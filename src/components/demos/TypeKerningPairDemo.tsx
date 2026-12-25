"use client";
import React, { useRef, useState } from "react";

const MODES = [
  { l: "-0.08em", x: -4.2 },
  { l: "0.00em", x: 0 },
  { l: "+0.08em", x: 4.2 },
];

export function TypeKerningPairDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 320,
  shift = 6,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  shift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [kern, setKern] = useState(-4.2);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startK: -4.2 });
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const em = (kern / 52.5).toFixed(2);
  const activeIdx = MODES.reduce(
    (best, m, i) => (Math.abs(m.x - kern) < Math.abs(MODES[best].x - kern) ? i : best),
    0,
  );

  return (
    <div
      className="rm-tkp"
      data-craft="type-kerning-pair"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms", "--shift": shift + "px" } as React.CSSProperties}
    >
      <style>
        {`.rm-tkp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-tkp,.rm-tkp[data-dark='true']){background:#111112;color:#F4F4F5}.tkp-pair{display:flex;align-items:baseline;font-size:17cqw;font-weight:760;line-height:1}.tkp-v{color:#E0311F;cursor:ew-resize;touch-action:none;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.tkp-v.is-drag{transition:none}.tkp-read{font:600 2cqw ui-monospace,monospace;font-variant-numeric:tabular-nums;opacity:.65}.tkp-row{display:flex;gap:2cqw}.tkp-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1cqw 2.6cqw;border-radius:99px;font:600 2cqw ui-monospace,monospace;cursor:pointer}.tkp-row button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}`}
      </style>
      <div className="tkp-pair">
        <span>A</span>
        <span
          className={"tkp-v" + (dragging ? " is-drag" : "")}
          style={{ transform: `translateX(${kern.toFixed(2)}cqw)` }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            dragRef.current = { startX: e.clientX, startK: kern };
            setDragging(true);
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            const dx = (e.clientX - dragRef.current.startX) * 0.08;
            setKern(Math.max(-6.3, Math.min(6.3, dragRef.current.startK + dx)));
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          title="左右拖动 V 微调字偶距"
        >
          V
        </span>
      </div>
      <div className="tkp-read">{Number(em) >= 0 ? "+" : ""}{em}em</div>
      <div className="tkp-row">
        {MODES.map((m, i) => (
          <button
            key={m.l}
            type="button"
            aria-pressed={i === activeIdx}
            onClick={() => setKern(m.x)}
          >
            {m.l}
          </button>
        ))}
      </div>
    </div>
  );
}
