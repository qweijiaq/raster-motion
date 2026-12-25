"use client";
import React, { useState } from "react";
import { usePull, dragAxis } from "./wave-input";
export function PrecisionJogShuttleDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  angle = 24,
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
  const [frame, set] = useState(24);
  const jog = usePull(
    (dx) => set((f) => Math.max(0, Math.min(99, f + Math.round(dx / 1.4)))),
    () => set((f) => Math.min(99, f + 1)),
  );
  const keys = dragAxis(cn ? "逐帧定位" : "Frame", frame, 0, 99, set);
  return (
    <div
      data-craft="precision-jog-shuttle"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.jogwell{width:44cqw;height:44cqw;background:repeating-conic-gradient(var(--sub) 0 1deg,transparent 1deg 10deg);border-radius:50%;display:grid;place-items:center}.jogrim{width:39cqw;height:39cqw;border-radius:50%;background:linear-gradient(140deg,#44444b,#18181a);box-shadow:0 1cqw 3cqw #0003,inset 0 0 .8cqw #fff4;border:1.3cqw solid var(--surface);transition:transform var(--tempo) var(--settle);position:relative}.jogrim i{position:absolute;width:8cqw;height:8cqw;top:3cqw;left:calc(50% - 4cqw);background:#18181b;box-shadow:inset 0 .8cqw 1.2cqw #0009,0 .3cqw .5cqw #fff4;border-radius:50%}`}</style>

      <div
        className="jogwell"
        {...keys}
        {...jog.handlers}
        aria-valuetext={frame + (cn ? " 帧" : " frames")}
      >
        <div
          className="jogrim"
          style={{
            transform: `rotate(${frame * angle + Math.max(-180, Math.min(180, jog.delta.x * 4))}deg)`,
            transitionDuration: jog.delta.x ? "0ms" : ms + "ms",
          }}
        >
          <i />
        </div>
      </div>
      <div className="wave-row">
        <button
          type="button"
          className="wave-key"
          disabled={!frame}
          onClick={() => set(frame - 1)}
        >
          −1
        </button>
        <output className="readout">F {String(frame).padStart(3, "0")}</output>
        <button
          type="button"
          className="wave-key"
          disabled={frame === 99}
          onClick={() => set(frame + 1)}
        >
          +1
        </button>
      </div>
    </div>
  );
}
