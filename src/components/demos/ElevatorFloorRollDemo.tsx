"use client";
import React, { useState } from "react";
export function ElevatorFloorRollDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  lift = 14,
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
  const floors = ["B1", "01", "02", "03", "04", "05"];
  const [level, set] = useState(2);
  const [target, go] = useState(2);
  React.useEffect(() => {
    if (target === level) return;
    if (reducedMotion) {
      set(target);
      return;
    }
    const timer = window.setTimeout(
      () => set(level + Math.sign(target - level)),
      Math.max(ms * 0.85, 145),
    );
    return () => clearTimeout(timer);
  }, [level, target, ms, reducedMotion]);
  return (
    <div
      data-craft="elevator-floor-roll"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.floorpanel{display:grid;grid-template-columns:29cqw auto;align-items:center;gap:1.8cqw 6cqw;text-align:center}.floorwin{grid-column:1;align-self:end;background:#1d1d21;box-shadow:var(--relief);border-radius:2cqw;padding:0;color:#ff745b;font-size:8cqw;font-weight:630;overflow:hidden}.floorwin>div{height:14cqw;transition:transform calc(var(--tempo)*.83) var(--settle)}.floorwin>div>div{display:grid;place-items:center}.floorpanel output{grid-column:1;align-self:start}.floorpad{grid-column:2;grid-row:1/3;display:grid;grid-template-columns:1fr 1fr;gap:1.65cqw}.floorpad button.wave-key{border-radius:50%;height:12cqw;width:12cqw;font-size:3.5cqw;padding:0}`}</style>

      <div className="floorpanel">
        <div className="floorwin" style={{ height: lift + "cqw" }}>
          <div style={{ transform: `translateY(${(level - 5) * lift}cqw)` }}>
            {[...floors].reverse().map((n) => (
              <div
                key={n}
                aria-hidden={n !== floors[level]}
                style={{ height: lift + "cqw" }}
              >
                {n}
              </div>
            ))}
          </div>
        </div>
        <output aria-live="polite" className="engraved">
          {level === target
            ? cn
              ? "已到达"
              : "Arrived"
            : target > level
              ? cn
                ? "上行 ↑"
                : "Going up ↑"
              : cn
                ? "下行 ↓"
                : "Going down ↓"}
        </output>
        <div className="floorpad">
          {floors.map((s, i) => (
            <button
              className="wave-key"
              type="button"
              key={s}
              aria-pressed={target === i}
              onClick={() => go(i)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
