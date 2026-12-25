"use client";
import React, { useRef, useState } from "react";

export function RubberToggleDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  stretch = 28,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stretch?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [on, setOn] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [dragP, setDragP] = useState<number | null>(null);
  const startRef = useRef<{ x: number; was: boolean } | null>(null);

  const p = dragP !== null ? dragP : on ? 1 : 0;
  const trackW = 40;
  const knobD = 18;
  const pad = 2.6;
  const travel = trackW - knobD - pad * 2;
  const sx = pressed ? 1 + stretch / 100 : 1;
  const knobW = knobD * sx;
  const tx = pad + p * (trackW - knobW - pad * 2);

  const trans =
    dragP !== null
      ? "width 140ms var(--settle)"
      : `transform ${ms}ms cubic-bezier(.34,1.28,.64,1), width ${Math.round(ms * 0.65)}ms var(--settle), background-color ${Math.round(ms * 0.8)}ms ease`;

  return (
    <div
      className="rm-rt"
      data-craft="rubber-toggle"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-rt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.2cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-rt[data-dark="true"],[data-theme="dark"] .rm-rt{background:#111112;color:#F4F4F5}
        .rm-rt *{box-sizing:border-box}
        .rt-card{background:#FFFFFF;border-radius:3.6cqw;padding:5.4cqw 7cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;align-items:center;gap:4cqw}
        .rm-rt[data-dark="true"] .rt-card,[data-theme="dark"] .rm-rt .rt-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .rt-track{appearance:none;border:0;padding:0;width:40cqw;height:23.2cqw;border-radius:99px;position:relative;cursor:pointer;touch-action:none;background:#E4E4E7;box-shadow:inset 0 .45cqw 1.2cqw rgba(0,0,0,.09);transition:background-color 260ms ease}
        .rm-rt[data-dark="true"] .rt-track,[data-theme="dark"] .rm-rt .rt-track{background:#323236;box-shadow:inset 0 .5cqw 1.4cqw rgba(0,0,0,.4)}
        .rt-track[aria-checked="true"]{background:#18181B}
        .rm-rt[data-dark="true"] .rt-track[aria-checked="true"],[data-theme="dark"] .rm-rt .rt-track[aria-checked="true"]{background:#E0311F}
        .rt-knob{position:absolute;top:2.6cqw;left:0;height:18cqw;border-radius:99px;background:#FFFFFF;box-shadow:0 1.2cqw 2.4cqw -0.4cqw rgba(0,0,0,.22),0 .25cqw .6cqw rgba(0,0,0,.08);pointer-events:none;display:grid;place-items:center}
        .rt-dot{width:2.2cqw;height:2.2cqw;border-radius:50%;background:#E0311F;transition:opacity 200ms ease,transform 260ms var(--settle)}
        .rt-meta{width:40cqw;display:flex;align-items:center;justify-content:space-between;font-size:2.96cqw;letter-spacing:.02em}
        .rt-meta strong{font-weight:620}
        .rt-meta span{font-weight:520;opacity:.5;text-transform:uppercase;letter-spacing:.08em;font-size:2.64cqw}
        @media(prefers-reduced-motion:reduce){.rm-rt *{transition:none!important}}
      `}</style>

      <div className="rt-card">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={lang === "zh" ? "橡皮筋开关" : "Rubber toggle"}
          className="rt-track"
          onPointerDown={(e) => {
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            startRef.current = { x: e.clientX, was: on };
            setPressed(true);
          }}
          onPointerMove={(e) => {
            const s = startRef.current;
            if (!s) return;
            const dx = e.clientX - s.x;
            const span = Math.max(
              40,
              (e.currentTarget.offsetWidth * travel) / trackW,
            );
            if (Math.abs(dx) > 3) {
              const base = s.was ? 1 : 0;
              setDragP(Math.max(0, Math.min(1, base + dx / span)));
            }
          }}
          onPointerUp={(e) => {
            const s = startRef.current;
            startRef.current = null;
            setPressed(false);
            if (!s) return;
            const dx = Math.abs(e.clientX - s.x);
            if (dx < 5) setOn(!s.was);
            else if (dragP !== null) setOn(dragP >= 0.5);
            setDragP(null);
          }}
          onPointerCancel={() => {
            startRef.current = null;
            setPressed(false);
            setDragP(null);
          }}
          onClick={(e) => {
            if (!e.detail) setOn((v) => !v);
          }}
        >
          <span
            className="rt-knob"
            style={{
              width: `${knobW.toFixed(2)}cqw`,
              transform: `translateX(${tx.toFixed(2)}cqw)`,
              transition: trans,
            }}
            aria-hidden
          >
            <i
              className="rt-dot"
              style={{
                opacity: on || p > 0.55 ? 1 : 0.18,
                transform: `scale(${on || p > 0.55 ? 1 : 0.72})`,
              }}
            />
          </span>
        </button>

        <div className="rt-meta">
          <strong>{lang === "zh" ? "触感静音" : "Haptic Mute"}</strong>
          <span aria-live="polite">
            {on
              ? lang === "zh"
                ? "开启"
                : "ON"
              : lang === "zh"
                ? "关闭"
                : "OFF"}
          </span>
        </div>
      </div>
    </div>
  );
}
