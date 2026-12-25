"use client";
import React, { useState } from "react";
export function PushButtonLatchDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  lift = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [down, set] = useState(false);
  return (
    <div
      data-craft="push-button-latch"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.latchbed{padding:3cqw;border-radius:50%}.latchkey{width:29cqw;height:29cqw;background:#dd361e;color:white;border-radius:50%;font-weight:650;letter-spacing:.1em;font-size:3.2cqw;box-shadow:0 var(--lift) #951c0e,0 2.4cqw 3cqw #0006,inset 0 .6cqw .8cqw #fff4;translate:0 calc(-1 * var(--lift));transition:box-shadow var(--tempo),translate var(--tempo) var(--spring)}.latchkey[aria-pressed=true]{translate:0 0;box-shadow:inset 0 1.4cqw 2cqw #0004,0 0 1.8cqw #e34b2866}.latchkey:active{translate:0 .8cqw;box-shadow:inset 0 2cqw 3cqw #0004}`}</style>

      <div className="latchbed metal">
        <button
          type="button"
          className="latchkey"
          aria-pressed={down}
          onClick={() => set(!down)}
          style={{ "--lift": lift / 5 + "cqw" } as React.CSSProperties}
        >
          PUSH
        </button>
      </div>
      <output className="engraved">
        {down ? (cn ? "锁定" : "Latched") : cn ? "弹起" : "Released"}
      </output>
    </div>
  );
}
