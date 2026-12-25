"use client";
import React, { useState } from "react";
export function DipSwitchBankDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  snap = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  snap?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [code, set] = useState(10);
  const bits = code.toString(2).padStart(4, "0");
  return (
    <div
      data-craft="dip-switch-bank"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.dipcase{display:flex;background:#242427;padding:3cqw;gap:1.4cqw;border-radius:2.9cqw;box-shadow:var(--lift-shadow)}.dipslot{display:grid;place-items:center;gap:1.6cqw;font-size:3cqw;color:#bbb}.dipslot span{display:block;background:#0d0d10;padding:1cqw;width:9cqw;height:21cqw;border-radius:1.4cqw}.dipslot i{display:block;height:9cqw;border-radius:1cqw;transition:transform var(--tempo)}.dipslot[aria-checked=true] i{background:#f04a30;box-shadow:inset 0 .5cqw .8cqw #fff4}.dipslot[aria-checked=true]{color:white}`}</style>

      <div className="dipcase">
        {[8, 4, 2, 1].map((bit, i) => (
          <button
            key={bit}
            type="button"
            className="dipslot"
            role="switch"
            aria-label={cn ? "第 " + (i + 1) + " 位" : "Bit " + (i + 1)}
            aria-checked={!!(code & bit)}
            onClick={() => set((v) => v ^ bit)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                set(e.key === "ArrowUp" ? code | bit : code & ~bit);
              }
            }}
          >
            <span>
              <i
                className="metal"
                style={{
                  transform: `translateY(${code & bit ? 0 : 10}cqw)`,
                  transitionTimingFunction: `cubic-bezier(.22,.96,.34,${1 + snap / 100})`,
                }}
              />
            </span>
            {bit}
          </button>
        ))}
      </div>
      <output className="readout">
        {bits}　<span className="engraved">=</span>　
        {String(code).padStart(2, "0")}
      </output>
    </div>
  );
}
