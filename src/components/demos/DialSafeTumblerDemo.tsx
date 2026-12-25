"use client";
import React, { useRef, useState } from "react";

export function DialSafeTumblerDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 340,
  deg = 45,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  deg?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [rot, setRot] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dialRef = useRef<HTMLButtonElement>(null);
  const dragRef = useRef({ lastAngle: 0, moved: false });
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const pointerAngle = (e: React.PointerEvent<HTMLButtonElement>) => {
    const r = dialRef.current!.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    return (Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180) / Math.PI;
  };

  const norm = ((Math.round(rot / deg) % 8) + 8) % 8;
  const num = norm * 10;

  return (
    <div
      className="rm-dst"
      data-craft="dial-safe-tumbler"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {`.rm-dst{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-dst,.rm-dst[data-dark='true']){background:#111112;color:#F4F4F5}.dst-mark{width:1cqw;height:3.6cqw;background:#E0311F;border-radius:99px}.dst-dial{appearance:none;border:0;width:30cqw;height:30cqw;border-radius:50%;background:#18181B;color:#fff;position:relative;cursor:grab;touch-action:none;transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1);box-shadow:0 16px 32px -14px rgba(0,0,0,.4)}.dst-dial.is-drag{cursor:grabbing;transition:none}.dst-dial i{position:absolute;left:50%;top:2.8cqw;width:1.4cqw;height:5.5cqw;margin-left:-.7cqw;border-radius:99px;background:#E0311F}.dst-dial b{position:absolute;left:50%;top:50%;width:.8cqw;height:28cqw;margin-left:-.4cqw;margin-top:-14cqw;pointer-events:none}.dst-dial b::before{content:"";position:absolute;top:0;left:0;width:100%;height:2cqw;background:rgba(255,255,255,.35)}.dst-read{font:700 3.4cqw ui-monospace,monospace;font-variant-numeric:tabular-nums}`}
      </style>
      <div className="dst-mark" />
      <button
        ref={dialRef}
        type="button"
        className={"dst-dial" + (dragging ? " is-drag" : "")}
        style={{ transform: `rotate(${rot}deg)` }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragRef.current = { lastAngle: pointerAngle(e), moved: false };
          setDragging(true);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          const a = pointerAngle(e);
          let delta = a - dragRef.current.lastAngle;
          if (delta > 180) delta -= 360;
          if (delta < -180) delta += 360;
          if (Math.abs(delta) > 1.5) dragRef.current.moved = true;
          dragRef.current.lastAngle = a;
          setRot((r) => r + delta);
        }}
        onPointerUp={() => {
          setDragging(false);
          if (!dragRef.current.moved) {
            setRot((r) => r + deg);
          } else {
            setRot((r) => Math.round(r / deg) * deg);
          }
        }}
        onPointerCancel={() => setDragging(false)}
        aria-label="Turn dial"
      >
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <b key={a} style={{ transform: `rotate(${a}deg)` }} aria-hidden />
        ))}
        <i />
      </button>
      <div className="dst-read">{String(num).padStart(2, "0")}</div>
    </div>
  );
}
