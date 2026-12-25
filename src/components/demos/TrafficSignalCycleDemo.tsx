"use client";
import React, { useState } from "react";
export function TrafficSignalCycleDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  blur = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  blur?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [signal, set] = useState(2);
  const labels = cn ? ["停止", "注意", "通行"] : ["Stop", "Caution", "Go"];
  return (
    <div
      data-craft="traffic-signal-cycle"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.lampbank{border-radius:3.8cqw;background:#1e1e21;padding:2cqw 3cqw;box-shadow:var(--lift-shadow)}.lampbank button{display:grid;place-items:center;width:13cqw;height:15cqw;border-radius:50%}.lampbank i{width:12cqw;height:12cqw;background:#353537;box-shadow:inset 0 1cqw 2cqw #0003;border-radius:50%;transition:background-color var(--tempo),box-shadow var(--tempo)}.lampbank [aria-pressed=true] i{background:var(--lamp);box-shadow:0 0 var(--glow) color-mix(in srgb,var(--lamp) 54%,transparent),inset 0 .55cqw .8cqw #fff3}`}</style>

      <div className="lampbank">
        {["#f0472d", "#ffb730", "#31bd75"].map((c, i) => (
          <button
            key={c}
            type="button"
            aria-label={labels[i]}
            aria-pressed={signal === i}
            onClick={() => set(i)}
            style={
              { "--lamp": c, "--glow": blur / 4 + "cqw" } as React.CSSProperties
            }
          >
            <i />
          </button>
        ))}
      </div>
      <output className="readout" aria-live="polite">
        <span key={signal} className="wave-step">
          {labels[signal]}
        </span>
      </output>
    </div>
  );
}
