"use client";
import React, { useState } from "react";
import { usePull, dragAxis } from "./wave-input";
export function DrawerSheetDetentDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  pull = 50,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  pull?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [step, set] = useState(1);
  const levels = [18, pull, 86];
  const names = cn ? ["收起", "半开", "展开"] : ["Low", "Half", "Full"];
  const drag = usePull(
    (_, dy) => set((i) => Math.max(0, Math.min(2, i - Math.round(dy / 17)))),
    () => set((i) => (i + 1) % 3),
  );
  const keys = dragAxis(
    cn ? "抽屉高度" : "Sheet height",
    step,
    0,
    2,
    set,
    true,
  );
  return (
    <div
      data-craft="drawer-sheet-detent"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.snapview{position:relative;width:44cqw;height:56cqw;overflow:hidden;border-radius:4.3cqw;box-shadow:var(--lift-shadow);background:var(--surface);translate:-9cqw 0}.snapmap{position:absolute;inset:0;background:linear-gradient(115deg,transparent 42%,var(--paper) 42% 47%,transparent 47%),linear-gradient(20deg,transparent 56%,var(--paper) 56% 61%,transparent 61%)}.snapmap i{position:absolute;left:46%;top:24%;background:var(--accent);width:5cqw;height:5cqw;border-radius:50% 50% 0;rotate:45deg}
.snapsheet{position:absolute;left:0;right:0;height:100%;padding:0 4cqw;background:var(--paper);border-radius:3cqw;transition:top var(--tempo) var(--snap);box-shadow:0 -1cqw 3cqw #0001;font-size:3.2cqw}.snapsheet strong{display:block;font-size:4cqw}.snapsheet[data-full=false]>div{visibility:hidden}.snapsheet>div{margin-top:6cqw}.snaphold{display:grid;place-items:center;width:100%;height:10cqw}.snaphold i{background:var(--sub);width:11cqw;height:1.2cqw;border-radius:1cqw}.snapsteps{display:grid;gap:1.4cqw;position:absolute;left:68%}`}</style>

      <div className="snapview">
        <div className="snapmap">
          <i />
        </div>
        <div
          className="snapsheet"
          data-full={step === 2}
          style={{
            top: `clamp(12%, calc(${100 - levels[step]}% + ${drag.delta.y}px), 82%)`,
            transitionDuration: drag.delta.y ? "0ms" : ms + "ms",
          }}
        >
          <button
            type="button"
            className="snaphold"
            {...keys}
            {...drag.handlers}
            aria-valuetext={names[step]}
          >
            <i />
          </button>
          <strong>{cn ? "美术馆" : "Art Museum"}</strong>
          <span className="engraved">09:00 – 18:00</span>
          <div>{cn ? "展览入口在北侧广场" : "Enter from North Square"}</div>
        </div>
      </div>
      <div className="snapsteps">
        {names.map((s, i) => (
          <button
            className="wave-key"
            type="button"
            key={s}
            aria-pressed={i === step}
            onClick={() => set(i)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
