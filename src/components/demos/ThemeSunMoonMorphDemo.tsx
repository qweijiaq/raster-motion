"use client";
import React, { useState } from "react";
export function ThemeSunMoonMorphDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  angle = 180,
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
  const [night, set] = useState(false);
  return (
    <div
      data-craft="theme-sun-moon-morph"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.solar{width:51cqw;height:26cqw;border-radius:28cqw;position:relative;background:#fff;box-shadow:var(--lift-shadow),inset 0 0 0 1px rgba(24,24,27,.08);transition:background-color var(--tempo),box-shadow var(--tempo)}:is([data-theme='dark'] [data-craft='theme-sun-moon-morph'],[data-craft='theme-sun-moon-morph'][data-dark='true']) .solar{background:#f0eee9;box-shadow:0 16px 30px -18px rgba(0,0,0,.72),inset 0 0 0 1px rgba(255,255,255,.18)}.solar span{display:block;margin-left:4cqw;width:18cqw;height:18cqw;position:relative;border-radius:50%;background:#de3b23;overflow:hidden;transition:transform var(--tempo) var(--spring),background var(--tempo)}.solar i{position:absolute;inset:0;border-radius:50%;transform:translate(110%,-60%);background:#fff;transition:inherit}.solar[aria-checked=true]{background:#29292d!important;box-shadow:0 16px 30px -18px rgba(0,0,0,.78),inset 0 0 0 1px rgba(255,255,255,.14)!important}.solar[aria-checked=true] span{transform:translateX(25cqw) rotate(var(--roll));background:#fff}.solar[aria-checked=true] i{transform:translate(-30%,24%);background:#29292d}`}</style>

      <button
        type="button"
        className="solar"
        role="switch"
        aria-checked={night}
        aria-label={cn ? "深色模式预览" : "Dark preview"}
        onClick={() => set(!night)}
        style={{ "--roll": angle + "deg" } as React.CSSProperties}
      >
        <span>
          <i />
        </span>
      </button>
      <output className="wave-hint">
        {night ? (cn ? "夜间" : "Night") : cn ? "白天" : "Day"}
      </output>
    </div>
  );
}
