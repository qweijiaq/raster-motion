"use client";
import { usePull } from "./wave-input";
import React, { useState } from "react";

function Wheel({
  name,
  count,
  value,
  step,
  change,
  depth,
}: {
  name: string;
  count: number;
  value: number;
  step: number;
  change: (v: number) => void;
  depth: number;
}) {
  const [dir, direction] = useState(0);
  const cycle = (n: number) => ((n % count) + count) % count;
  function roll(by: number) {
    direction(Math.sign(by));
    change(cycle(value + by));
  }
  const pull = usePull(
    (_, dy) => {
      if (Math.abs(dy) > 1)
        roll(-Math.sign(dy) * Math.max(1, Math.round(Math.abs(dy) / 9.3)));
    },
    () => roll(1),
  );
  return (
    <button
      type="button"
      className="twd-col"
      {...pull.handlers}
      role="spinbutton"
      aria-label={name}
      aria-valuenow={value * step}
      aria-valuemin={0}
      aria-valuemax={(count - 1) * step}
      onKeyDown={(e) => {
        const keys: Record<string, number> = {
          ArrowDown: -1,
          ArrowUp: 1,
          Home: -value,
          End: count - 1 - value,
          PageUp: 3,
          PageDown: -3,
        };
        if (!Object.hasOwn(keys, e.key)) return;
        e.preventDefault();
        e.stopPropagation();
        roll(keys[e.key]);
      }}
    >
      <span
        style={{
          transform: `translateY(clamp(-9.3cqw,${pull.delta.y}px,9.3cqw))`,
        }}
      >
        <span
          key={value}
          className="twd-track"
          style={{ "--offset": dir * 9.3 + "cqw" } as React.CSSProperties}
          aria-hidden
        >
          {[-2, -1, 0, 1, 2].map((offset) => (
            <span
              className="twd-item"
              key={offset}
              style={{
                opacity: offset ? 0.55 : 1,
                transform: `perspective(40cqw) rotateX(${offset * depth}deg)`,
              }}
            >
              {String(cycle(value + offset) * step).padStart(2, "0")}
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}
export function TimeWheelDrumDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  depth = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  depth?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [h, setH] = useState(9);
  const [m, setM] = useState(2);
  void sceneId;

  return (
    <div
      className="rm-twd"
      data-craft="time-wheel-drum"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--twd-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-twd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-twd{background:#111112;color:#F4F4F5}
        .rm-twd *{box-sizing:border-box}
        .twd-box{position:relative;display:flex;align-items:center;gap:2cqw;background:#FFFFFF;padding:3cqw 5cqw;border-radius:2.8cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.1);border:1px solid rgba(0,0,0,.07)}
        [data-theme="dark"] .twd-box{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .twd-col{display:flex;flex-direction:column;align-items:center;width:14cqw;height:28cqw;overflow:hidden;position:relative;cursor:pointer;mask-image:linear-gradient(180deg,transparent,#000 28%,#000 72%,transparent)}
        .twd-track{display:flex;flex-direction:column;transition:transform var(--twd-ms) var(--settle)}
        .twd-item{height:9.3cqw;display:grid;place-items:center;font-size:6cqw;font-weight:630;letter-spacing:-.04em}
        .twd-rail{position:absolute;left:3cqw;right:3cqw;top:50%;height:9.4cqw;margin-top:-4.7cqw;pointer-events:none}
        .twd-colon{font-size:5cqw;font-weight:630;color:#E0311F}
        .twd-lbl{font-size:2.7cqw;color:var(--sub);font-weight:600}
        @media(prefers-reduced-motion:reduce){.rm-twd *{transition:none!important}}
      .twd-rail{border:0;background:var(--tone);border-radius:1.5cqw}.twd-col{color:inherit;background:none;border:0;padding:0;cursor:ns-resize;line-height:1}.twd-track{display:block;animation:twd-turn var(--twd-ms) var(--settle) both;margin-top:-9.3cqw}.twd-item{height:9.3cqw}.twd-col:focus-visible{color:var(--signal-ink)}@keyframes twd-turn{from{transform:translateY(var(--offset))}to{transform:none}}
`}</style>
      <div className="twd-box">
        <div className="twd-rail" />
        <Wheel
          name={cn ? "小时" : "Hours"}
          count={24}
          value={h}
          change={setH}
          step={1}
          depth={depth}
        />
        <span className="twd-colon">:</span>
        <Wheel
          name={cn ? "分钟" : "Minutes"}
          count={4}
          value={m}
          change={setM}
          step={15}
          depth={depth}
        />
      </div>
      <div className="wave-hint">
        {cn ? "上下拨动，或点按走一格" : "Drag vertically or tap to advance"}
      </div>
    </div>
  );
}
