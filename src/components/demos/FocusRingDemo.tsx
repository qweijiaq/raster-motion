"use client";
import React, { useRef, useState } from "react";

export function FocusRingDemo({
  lang = "zh",
  sceneId = "architecture",
  duration = 420,
  aperture = 7,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  aperture?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const typeMode = sceneId === "type";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));

  // 0 = Foreground sharp (0.8m), 1 = Background sharp (∞)
  const [focus, setFocus] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const startVal = useRef(0);

  const fgBlur = Math.max(0, Math.min(aperture, focus * aperture * 1.12));
  const bgBlur = Math.max(0, Math.min(aperture, (1 - focus) * aperture * 1.12));
  const fgLocked = focus <= 0.1;
  const bgLocked = focus >= 0.9;
  const locked = fgLocked || bgLocked;

  const distLabel =
    focus >= 0.95
      ? "∞"
      : (0.8 + focus * 3.8).toFixed(1) + "m";

  const ringTrans = dragging
    ? "none"
    : `filter ${ms}ms cubic-bezier(.22,1,.36,1), transform ${ms}ms cubic-bezier(.22,1,.36,1)`;

  return (
    <div
      className="rm-fr"
      style={{ "--fr-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-fr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#141413;color:#f3f2ee;display:flex;flex-direction:column;justify-content:space-between;padding:4.2cqw 5cqw 3.8cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:"Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-fr *{box-sizing:border-box}
        .fr-view{position:relative;flex:1;border-radius:1cqw;overflow:hidden;background:#0e0e0d;border:1px solid #ffffff1a}
        .fr-bg{position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;will-change:filter,transform}
        .fr-bg-type{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(155deg,#1d2024,#111214)}
        .fr-bg-type span{font-size:21cqw;font-weight:700;letter-spacing:-.06em;color:#f2efe844}
        .fr-fg{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:5cqw 6cqw;pointer-events:none;will-change:filter,transform}
        .fr-fg-k{font-size:2.1cqw;letter-spacing:.14em;opacity:.85;font-weight:600;color:#ff785d}
        .fr-fg-h{font-size:8.6cqw;font-weight:700;letter-spacing:-.05em;line-height:.96;color:#fff;text-shadow:0 .6cqw 2cqw #0008;margin-top:.8cqw}
        .fr-reticle{position:absolute;left:50%;top:50%;width:9cqw;height:9cqw;transform:translate(-50%,-50%);border:1.5px solid #ffffff55;border-radius:50%;pointer-events:none;transition:border-color 180ms ease,transform 220ms cubic-bezier(.34,1.35,.64,1)}
        .fr-reticle.is-locked{border-color:#ff5a3c;transform:translate(-50%,-50%) scale(.92)}
        .fr-reticle::before,.fr-reticle::after{content:"";position:absolute;background:currentColor;opacity:.55}
        .fr-hud{position:absolute;left:2.8cqw;right:2.8cqw;top:2.4cqw;display:flex;justify-content:space-between;align-items:center;font-size:2.1cqw;letter-spacing:.08em;pointer-events:none}
        .fr-badge{padding:.45cqw 1.4cqw;border-radius:99px;background:#00000088;color:#d6d4ce;transition:background-color 180ms ease,color 180ms ease}
        .fr-badge.is-locked{background:#c43419;color:#fff}
        .fr-ring-wrap{margin-top:3cqw;display:flex;flex-direction:column;gap:1.8cqw}
        .fr-ring{position:relative;height:9.6cqw;border-radius:1cqw;background:linear-gradient(180deg,#252524,#181817 48%,#111110);border:1px solid #ffffff1c;overflow:hidden;cursor:ew-resize;touch-action:none;display:flex;align-items:center;justify-content:center}
        .fr-ticks{display:flex;align-items:flex-end;gap:1.55cqw;height:100%;padding:1.2cqw 0;transition:transform 80ms linear}
        .fr-tick{width:.45cqw;border-radius:.2cqw;background:#f2f0ea;flex-shrink:0}
        .fr-needle{position:absolute;top:0;bottom:0;left:50%;width:.55cqw;transform:translateX(-50%);background:#ff5a3c;pointer-events:none;box-shadow:0 0 1cqw #ff5a3c99}
        .fr-foot{display:flex;justify-content:space-between;align-items:center;font-size:2.35cqw}
        .fr-presets{display:flex;gap:1.4cqw}
        .fr-presets button{appearance:none;border:0;background:#ffffff12;color:#d8d6d0;font:inherit;font-size:2.2cqw;font-weight:600;padding:.7cqw 2cqw;border-radius:99px;cursor:pointer;transition:background-color 160ms ease,color 160ms ease,transform 150ms cubic-bezier(.22,1,.36,1)}
        .fr-presets button[aria-pressed="true"]{background:#ff5a3c;color:#fff}
        .fr-presets button:active{transform:scale(.93)}
        .fr-dist{font-weight:700;font-size:2.8cqw;color:#fff}
        @media(prefers-reduced-motion:reduce){.rm-fr *{transition:none!important}}
      `}</style>

      <div className="fr-view">
        {typeMode ? (
          <div
            className="fr-bg-type"
            style={{
              filter: `blur(${bgBlur.toFixed(2)}px)`,
              transform: `scale(${1 + (1 - focus) * 0.03})`,
              transition: ringTrans,
            }}
          >
            <span>1958</span>
          </div>
        ) : (
          <img
            src="/plates/ridge.jpg"
            alt=""
            draggable={false}
            loading="lazy"
            decoding="async"
            className="fr-bg"
            style={{
              filter: `blur(${bgBlur.toFixed(2)}px) contrast(1.06)`,
              transform: `scale(${1 + (1 - focus) * 0.04})`,
              transition: ringTrans,
            }}
          />
        )}

        <div
          className="fr-fg"
          style={{
            filter: `blur(${fgBlur.toFixed(2)}px)`,
            transform: `scale(${1 + focus * 0.035})`,
            transition: ringTrans,
          }}
        >
          <span className="fr-fg-k">
            {cn ? "前景 0.8m · 瑞士光学" : "FG 0.8m · OPTICS"}
          </span>
          <span className="fr-fg-h">
            {cn ? "清晰的层次" : "Plane of Focus"}
          </span>
        </div>

        <div className={locked ? "fr-reticle is-locked" : "fr-reticle"} aria-hidden />

        <div className="fr-hud">
          <span>f/1.4 · 50mm</span>
          <span className={locked ? "fr-badge is-locked" : "fr-badge"}>
            {locked
              ? fgLocked
                ? cn
                  ? "前景合焦"
                  : "FG LOCKED"
                : cn
                  ? "远景合焦"
                  : "BG LOCKED"
              : cn
                ? "手动对焦中"
                : "FOCUSING"}
          </span>
        </div>
      </div>

      <div className="fr-ring-wrap">
        <div
          role="slider"
          tabIndex={0}
          aria-label={cn ? "光学对焦环" : "Focus ring"}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(focus * 100)}
          aria-valuetext={distLabel}
          className="fr-ring"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            startX.current = e.clientX;
            startVal.current = focus;
            setDragging(true);
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            const w = Math.max(120, e.currentTarget.offsetWidth * 0.72);
            const next = Math.max(
              0,
              Math.min(1, startVal.current - (e.clientX - startX.current) / w),
            );
            setFocus(next);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowUp") {
              e.preventDefault();
              setFocus((v) => Math.min(1, Number((v + 0.1).toFixed(2))));
            } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
              e.preventDefault();
              setFocus((v) => Math.max(0, Number((v - 0.1).toFixed(2))));
            }
          }}
        >
          <div
            className="fr-ticks"
            style={{
              transform: `translateX(${(0.5 - focus) * 32}cqw)`,
              transition: dragging
                ? "none"
                : `transform ${ms}ms cubic-bezier(.22,1,.36,1)`,
            }}
            aria-hidden
          >
            {Array.from({ length: 49 }, (_, i) => {
              const distCenter = Math.abs(i - 24) / 24;
              const major = i % 6 === 0;
              return (
                <span
                  key={i}
                  className="fr-tick"
                  style={{
                    height: major ? "72%" : "40%",
                    opacity: Math.max(0.18, 1 - distCenter * 0.75),
                  }}
                />
              );
            })}
          </div>
          <div className="fr-needle" aria-hidden />
        </div>

        <div className="fr-foot">
          <div className="fr-presets">
            {[
              { label: "0.8m", val: 0 },
              { label: "2.4m", val: 0.45 },
              { label: "∞", val: 1 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                aria-pressed={Math.abs(focus - p.val) < 0.08}
                onClick={() => setFocus(p.val)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <span className="fr-dist" aria-live="polite">
            {distLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
