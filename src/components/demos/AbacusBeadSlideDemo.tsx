"use client";
import React, { useState } from "react";
import { usePull, dragAxis } from "./wave-input";
export function AbacusBeadSlideDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  travel = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [n, set] = useState(3);
  const clickPos = React.useRef(0);
  const tally = usePull(
    (x) => {
      if (Math.abs(x) > 2)
        set((v) => Math.min(5, Math.max(0, v + Math.sign(x))));
    },
    () =>
      set((v) =>
        Math.max(0, Math.min(5, v + (clickPos.current < 0.5 ? 1 : -1))),
      ),
  );
  const axis = dragAxis(cn ? "算盘计数" : "Count", n, 0, 5, set);
  return (
    <div
      data-craft="abacus-bead-slide"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.countframe{position:relative;height:24cqw;width:calc(55cqw + var(--travel));display:grid;align-items:center}.countbar{position:relative;height:18cqw}.countbar:before{position:absolute;content:"";top:8.3cqw;background:#99999e;inset-inline:-3cqw;height:1.4cqw;border-radius:2cqw}.countbar span{position:absolute;top:2cqw;width:10.7cqw;height:14cqw;display:block;border-radius:45%;box-shadow:inset 1cqw 1cqw 1.6cqw #fff3,inset -1cqw -1cqw 1.8cqw #0002,0 1.2cqw 1cqw #0001;transition:transform var(--tempo) var(--snap),background var(--tempo)}`}</style>

      <div
        className="countframe"
        style={
          { "--travel": Math.min(20, travel) + "cqw" } as React.CSSProperties
        }
      >
        <div
          className="countbar"
          {...axis}
          {...tally.handlers}
          aria-valuetext={n + " / 5"}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            clickPos.current =
              e.target instanceof HTMLElement && e.target.dataset.i
                ? Number(e.target.dataset.i) >= 5 - n
                  ? 1
                  : 0
                : (e.clientX - r.left) / r.width;
            tally.handlers.onClick(e);
          }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              data-i={i}
              style={{
                left: i * 11 + "cqw",
                transform: i >= 5 - n ? "translateX(var(--travel))" : "none",
                background: i >= 5 - n ? "var(--accent)" : "var(--ink)",
              }}
            />
          ))}
        </div>
      </div>
      <div className="wave-row">
        <button
          type="button"
          className="wave-key"
          disabled={!n}
          onClick={() => set(n - 1)}
        >
          −
        </button>
        <output className="readout">{n} / 5</output>
        <button
          type="button"
          className="wave-key"
          disabled={n === 5}
          onClick={() => set(n + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
