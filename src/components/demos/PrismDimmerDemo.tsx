"use client";
import React, { useRef, useState } from "react";

export function PrismDimmerDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 380,
  elastic = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  elastic?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const warm = sceneId === "warm";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [level, setLevel] = useState(66); // 0..100
  const [stretch, setStretch] = useState(0); // negative = pull down past 0, positive = pull up past 100
  const [dragging, setDragging] = useState(false);
  const startRef = useRef<{ y: number; level: number } | null>(null);

  const maxElastic = elastic / 100;
  const stretchAbs = Math.abs(stretch);
  const scaleY = 1 + stretchAbs;
  const scaleX = 1 - stretchAbs * 0.42;
  const origin = stretch >= 0 ? "50% 100%" : "50% 0%";
  const fillColor = warm ? "#F59E0B" : "#FFFFFF";
  const glowColor = warm
    ? `rgba(245,158,11,${(level / 100) * 0.34})`
    : `rgba(255,255,255,${(level / 100) * 0.65})`;

  return (
    <div
      className="rm-pd"
      data-craft="prism-dimmer"
      data-still={reducedMotion}
      data-warm={warm}
      style={{ "--pd-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-pd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;align-items:center;justify-content:center;gap:9cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-pd[data-warm="true"],[data-theme="dark"] .rm-pd{background:#111112;color:#F4F4F5}
        .rm-pd *{box-sizing:border-box}
        .pd-col-wrap{position:relative;display:grid;place-items:center}
        .pd-glow{position:absolute;inset:-4cqw;border-radius:8cqw;filter:blur(4cqw);pointer-events:none;transition:background-color 140ms ease}
        .pd-track{position:relative;width:21cqw;height:52cqw;border-radius:5.4cqw;background:rgba(0,0,0,.08);border:1px solid rgba(0,0,0,.04);overflow:hidden;cursor:ns-resize;touch-action:none;box-shadow:inset 0 .4cqw 1.2cqw rgba(0,0,0,.07),0 2cqw 4.5cqw -1.8cqw rgba(0,0,0,.12)}
        .rm-pd[data-warm="true"] .pd-track,[data-theme="dark"] .rm-pd .pd-track{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.08);box-shadow:inset 0 .4cqw 1.2cqw rgba(0,0,0,.28)}
        .pd-fill{position:absolute;left:0;right:0;bottom:0;border-radius:0 0 5.4cqw 5.4cqw;pointer-events:none}
        .pd-sun{position:absolute;bottom:4.6cqw;left:50%;width:6.2cqw;height:6.2cqw;transform:translateX(-50%);pointer-events:none;color:#18181B;transition:color 180ms ease}
        .rm-pd[data-warm="true"] .pd-sun,[data-theme="dark"] .rm-pd .pd-sun{color:#F4F4F5}
        .pd-side{display:flex;flex-direction:column;gap:2.6cqw;min-width:22cqw}
        .pd-val{font-size:10.5cqw;font-weight:650;letter-spacing:-.05em;line-height:.95}
        .pd-val span{font-size:4.2cqw;font-weight:500;color:var(--sub);margin-left:.6cqw}
        .pd-stops{display:flex;gap:1.4cqw}
        .pd-stops button{appearance:none;border:0;background:rgba(128,128,128,.14);color:inherit;font:inherit;font-size:2.72cqw;font-weight:560;padding:1.48cqw 1.9cqw;border-radius:99px;cursor:pointer;transition:background-color 160ms ease,color 160ms ease,transform 150ms var(--settle)}
        .pd-stops button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-pd[data-warm="true"] .pd-stops button[aria-pressed="true"],[data-theme="dark"] .rm-pd .pd-stops button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        .pd-stops button:active{transform:scale(.93)}
        @media(prefers-reduced-motion:reduce){.rm-pd *{transition:none!important}}
      `}</style>

      <div className="pd-col-wrap">
        <i
          className="pd-glow"
          style={{ backgroundColor: glowColor }}
          aria-hidden
        />
        <div
          role="slider"
          tabIndex={0}
          aria-label={lang === "zh" ? "亮度调节" : "Brightness"}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(level)}
          className="pd-track"
          style={{
            transformOrigin: origin,
            transform: `scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`,
            transition: dragging
              ? "none"
              : `transform ${ms}ms cubic-bezier(.34,1.45,.64,1)`,
          }}
          onPointerDown={(e) => {
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            startRef.current = { y: e.clientY, level };
            setDragging(true);
          }}
          onPointerMove={(e) => {
            const s = startRef.current;
            if (!s) return;
            const h = Math.max(100, e.currentTarget.offsetHeight);
            const raw = s.level + ((s.y - e.clientY) / h) * 100;
            if (raw > 100) {
              setLevel(100);
              setStretch(
                Math.min(maxElastic, ((raw - 100) / 140) * maxElastic),
              );
            } else if (raw < 0) {
              setLevel(0);
              setStretch(-Math.min(maxElastic, (-raw / 140) * maxElastic));
            } else {
              setLevel(raw);
              setStretch(0);
            }
          }}
          onPointerUp={() => {
            startRef.current = null;
            setDragging(false);
            setStretch(0);
          }}
          onPointerCancel={() => {
            startRef.current = null;
            setDragging(false);
            setStretch(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "ArrowRight") {
              e.preventDefault();
              setLevel((v) => Math.min(100, v + 5));
            } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
              e.preventDefault();
              setLevel((v) => Math.max(0, v - 5));
            }
          }}
        >
          <div
            className="pd-fill"
            style={{
              height: `${level.toFixed(2)}%`,
              background: fillColor,
              transition: dragging ? "none" : `height ${ms}ms var(--settle)`,
            }}
          />
          <svg
            className="pd-sun"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            style={{
              color: level > 18 ? "#18181B" : undefined,
              transform: `translateX(-50%) scale(${(0.86 + (level / 100) * 0.2).toFixed(3)}) rotate(${(level * 0.6).toFixed(1)}deg)`,
              transition: dragging
                ? "color 150ms ease"
                : `transform ${ms}ms var(--settle), color 150ms ease`,
            }}
            aria-hidden
          >
            <circle cx="12" cy="12" r="4" fill="currentColor" />
            <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7" />
          </svg>
        </div>
      </div>

      <div className="pd-side">
        <div className="pd-val" aria-live="polite">
          {Math.round(level)}
          <span>%</span>
        </div>
        <div className="pd-stops">
          {[20, 66, 100].map((val) => (
            <button
              key={val}
              type="button"
              aria-pressed={Math.abs(level - val) < 4}
              onClick={() => {
                setStretch(0);
                setLevel(val);
              }}
            >
              {val}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
