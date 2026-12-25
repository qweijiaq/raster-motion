"use client";
import React, { useState } from "react";
export function SafetyCoverSwitchDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  angle = 68,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [open, lift] = useState(false),
    [armed, arm] = useState(false);
  const cover = React.useRef<HTMLButtonElement>(null);
  function lid() {
    if (open) arm(false);
    lift(!open);
  }
  return (
    <div
      data-craft="safety-cover-switch"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.guard{width:30cqw;height:31cqw;display:grid;place-items:center;background:#2a2a2d;border-radius:3cqw;position:relative;margin-top:9cqw;perspective:85cqw;box-shadow:var(--lift-shadow)}.guard .guardkey,.guard .guardkey:disabled{width:18cqw;height:18cqw;border-radius:50%;font-size:3.8cqw;font-weight:650;background:#515156;color:white;box-shadow:var(--relief)}.guard .guardkey[aria-pressed=true]{background:#d53520}.guardlid{position:absolute;inset:1cqw;border-radius:2cqw;background:#e3391ee8;transform-origin:50% 0;box-shadow:inset 0 .5cqw .6cqw #fff4,inset 0 -.72cqw .84cqw #741c1055;transition:transform var(--tempo) var(--snap)}.guardlid span{position:absolute;bottom:2cqw;left:8cqw;right:8cqw;height:1cqw;background:#fff8;border-radius:2cqw}`}</style>

      <div
        className="guard"
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            e.stopPropagation();
            lid();
            cover.current?.focus();
          }
        }}
      >
        <button
          className="guardkey"
          type="button"
          aria-pressed={armed}
          disabled={!open}
          onClick={() => arm(!armed)}
        >
          {armed ? "ON" : "OFF"}
        </button>
        <button
          type="button"
          className="guardlid"
          ref={cover}
          aria-label={cn ? "防护盖" : "Safety cover"}
          aria-expanded={open}
          onClick={lid}
          style={{
            transform: `rotateX(${open ? Math.max(107, angle + 40) : 0}deg)`,
          }}
        >
          <span />
        </button>
      </div>
      <button type="button" className="wave-key" onClick={lid}>
        {open
          ? cn
            ? "合盖复位"
            : "Close and reset"
          : cn
            ? "掀开护盖"
            : "Open guard"}
      </button>
    </div>
  );
}
