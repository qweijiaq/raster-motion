"use client";
import React, { useState } from "react";
import { surface } from "./wave-input";
export function CompassRoseTiltDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  tilt = 18,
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
  const [[x, y], set] = useState<[number, number]>([0, 0]);
  const reset = () => set([0, 0]);
  function steer(u: number, v: number) {
    set([u * 2 - 1, v * 2 - 1]);
  }
  return (
    <div
      data-craft="compass-rose-tilt"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.azpad{width:52cqw;height:52cqw;perspective:90cqw;display:grid;place-items:center}.azdisc{width:45cqw;border-radius:50%;background:linear-gradient(148deg,#38383e,#18181b);box-shadow:0 1cqw #47474a,0 2.8cqw 4cqw #0003;transition:transform calc(.55 * var(--tempo)) var(--settle);pointer-events:none}`}</style>

      <div
        className="azpad"
        tabIndex={0}
        role="group"
        aria-label={
          cn ? "用方向键倾斜，按回车回正" : "Tilt with arrows, Enter to center"
        }
        {...surface(steer, reset, true)}
        onPointerLeave={(e) => {
          if (!e.buttons) reset();
        }}
        onBlur={reset}
        onKeyDown={(e) => {
          const dir: Record<string, [number, number]> = {
            ArrowLeft: [-1, 0],
            ArrowRight: [1, 0],
            ArrowUp: [0, -1],
            ArrowDown: [0, 1],
            Enter: [0, 0],
            Home: [0, 0],
          };
          if (Object.hasOwn(dir, e.key)) {
            e.preventDefault();
            e.stopPropagation();
            set(dir[e.key]);
          }
        }}
      >
        <div
          className="azdisc"
          style={{
            transform: `rotateY(${x * tilt}deg) rotateX(${-y * tilt}deg)`,
          }}
        >
          <svg width="100%" viewBox="-50 -50 100 100" aria-hidden>
            {Array.from({ length: 32 }, (_, i) => (
              <path
                d={i % 4 ? "M0 -43v3" : "M0 -43v6"}
                stroke="white"
                strokeOpacity=".6"
                strokeWidth="1"
                key={i}
                transform={`rotate(${i * 11.25})`}
              />
            ))}
            <path d="M-32 0L-6 -6L0 -34L6 -6L32 0L6 6L0 34L-6 6Z" fill="#eee" />
            <path d="M0 0L0 -34L6 -6Z M0 0L-6 -6L0 -34Z" fill="#ee4225" />
            <circle r="3" fill="#242426" />
          </svg>
        </div>
      </div>
      <output className="engraved">
        {x || y
          ? `X　${Math.round(x * tilt)}°　Y　${Math.round(y * tilt)}°`
          : cn
            ? "移动指针或使用方向键"
            : "Move pointer or use arrows"}
      </output>
    </div>
  );
}
