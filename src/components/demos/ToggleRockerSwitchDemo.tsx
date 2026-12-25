"use client";
import React, { useState } from "react";
import { usePull } from "./wave-input";
export function ToggleRockerSwitchDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  tilt = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  tilt?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [on, set] = useState(true);
  const flip = usePull(
    (dx) => set(dx < 0),
    () => set((v) => !v),
  );
  return (
    <div
      data-craft="toggle-rocker-switch"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.rockwell{width:45cqw;height:26cqw;padding:2.5cqw;background:#242427;border-radius:4cqw;box-shadow:var(--lift-shadow),inset 0 0 1.2cqw #0009;perspective:70cqw}
.rockplate{width:100%;height:100%;display:flex;align-items:center;justify-content:space-around;background:linear-gradient(95deg,#e44329,#ca321c);color:white;font-size:5cqw;border-radius:2cqw;box-shadow:.9cqw .8cqw 1.4cqw #0007,inset 0 .6cqw .9cqw #fff3;transition:transform var(--tempo) var(--snap),box-shadow var(--tempo),background-color var(--tempo)}.rockplate[aria-checked=false]{background:#505056;box-shadow:-1cqw .8cqw 1.4cqw #0007,inset 0 .6cqw .9cqw #fff2}.rockplate[aria-checked=true] span:last-child,.rockplate[aria-checked=false] span:first-child{opacity:.48}`}</style>

      <div className="rockwell">
        <button
          type="button"
          className="rockplate"
          role="switch"
          aria-label={cn ? "电源" : "Power"}
          aria-checked={on}
          {...flip.handlers}
          style={{ transform: `rotateY(${on ? -tilt : tilt}deg)` }}
        >
          <span>Ⅰ</span>
          <span>○</span>
        </button>
      </div>
      <output className="engraved">
        {on ? (cn ? "已接通" : "Power on") : cn ? "已断开" : "Power off"}
      </output>
    </div>
  );
}
