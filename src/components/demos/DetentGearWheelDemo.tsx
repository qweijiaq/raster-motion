"use client";
import React, { useState } from "react";
import { usePull } from "./wave-input";
export function DetentGearWheelDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  angle = 45,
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
  const [pos, set] = useState(2);
  const count = Math.round(360 / angle),
    notch = 360 / count;
  const jog = usePull(
    (x) =>
      set((s) => s + Math.sign(x) * Math.max(1, Math.round(Math.abs(x) / 7))),
    () => set((s) => s + 1),
  );
  const shown = ((pos % count) + count) % count;
  return (
    <div
      data-craft="detent-gear-wheel"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.toothwheel{width:44cqw;height:44cqw;position:relative;display:grid;place-items:center}.toothwheel span{position:absolute;width:34cqw;height:34cqw;background:var(--ink);border-radius:50%;transition:transform var(--tempo) var(--snap)}.toothwheel i{position:absolute;left:calc(50% - 2.5cqw);top:-4cqw;transform-origin:50% 21cqw;width:5cqw;height:7cqw;border-radius:.9cqw;background:var(--ink)}.toothwheel i:first-child{background:var(--accent)}.toothwheel b{position:relative;background:var(--paper);color:var(--ink);width:19cqw;height:19cqw;border-radius:50%;font-size:4.5cqw;display:grid;place-items:center}`}</style>

      <button
        className="toothwheel"
        type="button"
        {...jog.handlers}
        aria-label={cn ? "棘轮" : "Ratchet"}
        role="spinbutton"
        aria-valuenow={shown}
        aria-valuemin={0}
        aria-valuemax={count - 1}
        onKeyDown={(e) => {
          if (e.key.startsWith("Arrow")) {
            e.preventDefault();
            set(pos + (/Left|Down/.test(e.key) ? -1 : 1));
          }
        }}
      >
        <span style={{ transform: `rotate(${pos * notch}deg)` }}>
          {Array.from({ length: count }, (_, i) => (
            <i key={i} style={{ transform: `rotate(${i * notch}deg)` }} />
          ))}
        </span>
        <b>{Math.round(shown * notch)}°</b>
      </button>
      <div className="wave-row">
        <button className="wave-key" type="button" onClick={() => set(pos - 1)}>
          −
        </button>
        <output className="readout">
          {shown + 1} / {count}
        </output>
        <button className="wave-key" type="button" onClick={() => set(pos + 1)}>
          +
        </button>
      </div>
    </div>
  );
}
