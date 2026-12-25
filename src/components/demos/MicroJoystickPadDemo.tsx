"use client";
import React, { useState } from "react";
import { surface, useAfter } from "./wave-input";
export function MicroJoystickPadDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  radius = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  radius?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [[x, y], move] = useState([0, 0]);
  const dirs: [number, number][] = [
    [-1, 0],
    [0, -1],
    [0, 1],
    [1, 0],
  ];
  const after = useAfter();
  function reset() {
    move([0, 0]);
  }
  function push(a: number, b: number) {
    const magnitude = Math.max(1, Math.hypot(a, b));
    move([a / magnitude, b / magnitude]);
  }
  function tap(i: number) {
    move(dirs[i]);
    after(reset, ms + 155);
  }
  return (
    <div
      data-craft="micro-joystick-pad"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.stickwell{width:43cqw;height:43cqw;display:grid;place-items:center;background:var(--surface);box-shadow:var(--relief);border-radius:50%}.stickwell span{display:grid;place-items:center;width:21cqw;height:21cqw;border-radius:50%;background:linear-gradient(145deg,#36363c,#141417);box-shadow:0 1.4cqw 2.4cqw #0003,inset 0 .6cqw 1.4cqw #fff3;transition:transform var(--tempo) cubic-bezier(.24,1.28,.38,1.05)}.stickwell i{width:4cqw;height:4cqw;border-radius:50%;background:#f34a2c}`}</style>

      <div
        className="stickwell"
        {...surface((u, v) => {
          after(() => {}, 0);
          push(u * 2 - 1, v * 2 - 1);
        }, reset)}
        role="group"
        tabIndex={0}
        aria-label={cn ? "用方向键推摇杆" : "Move with arrow keys"}
        onKeyDown={(e) => {
          const i = ["ArrowLeft", "ArrowUp", "ArrowDown", "ArrowRight"].indexOf(
            e.key,
          );
          if (i !== -1) {
            e.preventDefault();
            tap(i);
          }
        }}
      >
        <span
          style={{
            transform: `translate(${x * Math.min(12, radius)}cqw,${y * Math.min(12, radius)}cqw)`,
          }}
        >
          <i />
        </span>
      </div>
      <div className="wave-row">
        {["←", "↑", "↓", "→"].map((sym, i) => (
          <button
            type="button"
            key={i}
            className="wave-key"
            aria-label={
              (cn ? ["左", "上", "下", "右"] : ["Left", "Up", "Down", "Right"])[
                i
              ]
            }
            onClick={() => tap(i)}
          >
            {sym}
          </button>
        ))}
      </div>
    </div>
  );
}
