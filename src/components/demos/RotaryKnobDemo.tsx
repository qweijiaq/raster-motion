"use client";
import React, { useRef, useState } from "react";

export function RotaryKnobDemo({
  lang = "zh",
  sceneId = "braun",
  duration = 360,
  sweep = 270,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  sweep?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "studio";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [value, setValue] = useState(50);
  const [dragging, setDragging] = useState(false);
  const startRef = useRef<{ y: number; val: number } | null>(null);

  const angle = -sweep / 2 + (value / 100) * sweep;
  const ticks = 25;

  return (
    <div
      className="rm-rk"
      data-craft="rotary-knob"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-rk{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.4cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-rk[data-dark="true"],[data-theme="dark"] .rm-rk{background:#111112;color:#F4F4F5}
        .rm-rk *{box-sizing:border-box}
        .rk-dial-wrap{position:relative;width:44cqw;height:44cqw;display:grid;place-items:center}
        .rk-ticks{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
        .rk-knob{appearance:none;border:0;padding:0;width:27cqw;height:27cqw;border-radius:50%;position:relative;cursor:ns-resize;touch-action:none;background:linear-gradient(155deg,#FFFFFF 0%,#F2F2F5 58%,#DFDFE4 100%);box-shadow:0 2.2cqw 4.2cqw -1.2cqw rgba(0,0,0,.18),0 .4cqw 1cqw rgba(0,0,0,.07),inset 0 .2cqw .35cqw rgba(255,255,255,.95)}
        .rm-rk[data-dark="true"] .rk-knob,[data-theme="dark"] .rm-rk .rk-knob{background:linear-gradient(155deg,#3A3A3E 0%,#232326 60%,#161618 100%);box-shadow:0 2.4cqw 4.6cqw -1.2cqw rgba(0,0,0,.65),inset 0 .2cqw .4cqw rgba(255,255,255,.14)}
        .rk-cap{position:absolute;inset:0;border-radius:50%;pointer-events:none}
        .rk-marker{position:absolute;top:2.8cqw;left:50%;width:1.4cqw;height:4.4cqw;border-radius:99px;background:#E0311F;transform:translateX(-50%)}
        .rk-foot{display:flex;align-items:center;gap:2.6cqw}
        .rk-read{font-size:3.36cqw;font-weight:650;min-width:7cqw;text-align:center}
        .rk-stops{display:flex;gap:.9cqw}
        .rk-stops button{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.68cqw;font-weight:560;padding:1.48cqw 1.8cqw;border-radius:99px;cursor:pointer;transition:background-color 160ms ease,color 160ms ease,transform 140ms ease}
        .rk-stops button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-rk[data-dark="true"] .rk-stops button[aria-pressed="true"],[data-theme="dark"] .rm-rk .rk-stops button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        .rk-stops button:active{transform:scale(.94)}
        @media(prefers-reduced-motion:reduce){.rm-rk *{transition:none!important}}
      `}</style>

      <div className="rk-dial-wrap">
        <svg className="rk-ticks" viewBox="0 0 120 120" aria-hidden>
          {Array.from({ length: ticks }, (_, i) => {
            const frac = i / (ticks - 1);
            const deg = -sweep / 2 + frac * sweep;
            const lit = frac * 100 <= value + 0.5;
            const major = i % 6 === 0;
            return (
              <line
                key={i}
                x1="60"
                y1={major ? "6" : "9"}
                x2="60"
                y2="14"
                stroke={lit ? "#E0311F" : "currentColor"}
                strokeOpacity={lit ? 0.95 : 0.22}
                strokeWidth={major ? "1.6" : "1.1"}
                strokeLinecap="round"
                transform={`rotate(${deg} 60 60)`}
                style={{
                  transition: "stroke 120ms ease, stroke-opacity 120ms ease",
                }}
              />
            );
          })}
        </svg>

        <button
          type="button"
          role="slider"
          aria-label={lang === "zh" ? "旋转增益" : "Gain knob"}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(value)}
          className="rk-knob"
          onPointerDown={(e) => {
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            startRef.current = { y: e.clientY, val: value };
            setDragging(true);
          }}
          onPointerMove={(e) => {
            const s = startRef.current;
            if (!s) return;
            const next = Math.max(
              0,
              Math.min(100, s.val + (s.y - e.clientY) * 0.72),
            );
            setValue(next);
          }}
          onPointerUp={() => {
            startRef.current = null;
            setDragging(false);
          }}
          onPointerCancel={() => {
            startRef.current = null;
            setDragging(false);
          }}
          onWheel={(e) => {
            e.preventDefault();
            setValue((v) => Math.max(0, Math.min(100, v - e.deltaY * 0.12)));
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "ArrowRight") {
              e.preventDefault();
              setValue((v) => Math.min(100, v + 5));
            } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
              e.preventDefault();
              setValue((v) => Math.max(0, v - 5));
            }
          }}
        >
          <span
            className="rk-cap"
            style={{
              transform: `rotate(${angle.toFixed(2)}deg)`,
              transition: dragging ? "none" : `transform ${ms}ms var(--settle)`,
            }}
            aria-hidden
          >
            <i className="rk-marker" />
          </span>
        </button>
      </div>

      <div className="rk-foot">
        <div className="rk-stops">
          {[0, 50, 100].map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={Math.abs(value - n) < 3}
              onClick={() => setValue(n)}
            >
              {n}
            </button>
          ))}
        </div>
        <span className="rk-read" aria-live="polite">
          {Math.round(value)}%
        </span>
      </div>
    </div>
  );
}
