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
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [focus, setFocus] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const startVal = useRef(0);

  const fgBlur = Math.max(0, Math.min(aperture, focus * aperture * 1.12));
  const bgBlur = Math.max(0, Math.min(aperture, (1 - focus) * aperture * 1.12));
  const fgLocked = focus <= 0.1;
  const bgLocked = focus >= 0.9;
  const locked = fgLocked || bgLocked;
  const distLabel = focus >= 0.95 ? "∞" : (0.8 + focus * 3.8).toFixed(1) + "m";

  const ringTrans = dragging
    ? "none"
    : `filter ${ms}ms var(--settle), transform ${ms}ms var(--settle)`;

  return (
    <div className="rm-fr2" data-craft="focus-ring" data-still={reducedMotion}>
      <style>{`
        .rm-fr2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5.2cqw 6.5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-fr2{background:#111112;color:#F4F4F5}
        .rm-fr2 *{box-sizing:border-box}
        .fr2-card{width:100%;height:100%;background:#FFFFFF;border-radius:3.6cqw;padding:2.8cqw;display:flex;flex-direction:column;justify-content:space-between;gap:2.6cqw;box-shadow:0 2cqw 4.5cqw -1.4cqw rgba(0,0,0,.11),0 .3cqw .9cqw rgba(0,0,0,.04)}
        [data-theme="dark"] .fr2-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.4cqw rgba(0,0,0,.55)}
        .fr2-view{position:relative;flex:1;border-radius:2.2cqw;overflow:hidden;background:#141416}
        .fr2-bg{position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;will-change:filter,transform}
        .fr2-bg-type{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(155deg,#1C1C1E,#111112)}
        .fr2-bg-type span{font-size:19cqw;font-weight:700;letter-spacing:-.06em;color:rgba(255,255,255,.28)}
        .fr2-fg{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:4cqw 5cqw;pointer-events:none;will-change:filter,transform}
        .fr2-fg-k{font-size:2.6cqw;letter-spacing:.1em;font-weight:600;color:rgba(255,255,255,.78)}
        .fr2-fg-h{font-size:7.2cqw;font-weight:650;letter-spacing:-.04em;line-height:1;color:#FFFFFF;text-shadow:0 .6cqw 2cqw rgba(0,0,0,.35);margin-top:.6cqw}
        .fr2-reticle{position:absolute;left:50%;top:50%;width:7.4cqw;height:7.4cqw;transform:translate(-50%,-50%);border:1.5px solid rgba(255,255,255,.5);border-radius:50%;pointer-events:none;transition:border-color 180ms ease,transform 240ms cubic-bezier(.34,1.35,.64,1)}
        .fr2-reticle.is-locked{border-color:#E0311F;transform:translate(-50%,-50%) scale(.92)}
        .fr2-hud{position:absolute;left:2.4cqw;right:2.4cqw;top:2.2cqw;display:flex;justify-content:space-between;align-items:center;font-size:2.56cqw;letter-spacing:.06em;color:rgba(255,255,255,.85);pointer-events:none}
        .fr2-badge{padding:.35cqw 1.3cqw;border-radius:99px;background:rgba(0,0,0,.42);backdrop-filter:blur(6px);transition:background-color 180ms ease}
        .fr2-badge.is-locked{background:#E0311F;color:#FFFFFF}
        .fr2-controls{display:flex;flex-direction:column;gap:1.8cqw;padding:0 .6cqw .4cqw}
        .fr2-ring{position:relative;height:8cqw;border-radius:1.4cqw;background:#F4F4F5;overflow:hidden;cursor:ew-resize;touch-action:none;display:flex;align-items:center;justify-content:center}
        [data-theme="dark"] .fr2-ring{background:#121214}
        .fr2-ticks{display:flex;align-items:flex-end;gap:1.45cqw;height:100%;padding:1cqw 0}
        .fr2-tick{width:.38cqw;border-radius:99px;background:#18181B;flex-shrink:0}
        [data-theme="dark"] .fr2-tick{background:#F4F4F5}
        .fr2-needle{position:absolute;top:.5cqw;bottom:.5cqw;left:50%;width:.48cqw;border-radius:99px;transform:translateX(-50%);background:#E0311F;pointer-events:none}
        .fr2-foot{display:flex;justify-content:space-between;align-items:center}
        .fr2-presets{display:flex;gap:.8cqw}
        .fr2-presets button{appearance:none;min-height:7.45cqw;border:0;background:transparent;color:var(--sub);font:inherit;font-size:2.72cqw;font-weight:560;padding:1.48cqw 1.8cqw;border-radius:99px;cursor:pointer;transition:background-color 160ms ease,color 160ms ease,transform 150ms var(--settle)}
        .fr2-presets button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        [data-theme="dark"] .fr2-presets button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        .fr2-presets button:active{transform:scale(.93)}
        .fr2-dist{font-size:2.88cqw;font-weight:650;color:inherit}
        @media(prefers-reduced-motion:reduce){.rm-fr2 *{transition:none!important}}
      `}</style>

      <div className="fr2-card">
        <div className="fr2-view">
          {typeMode ? (
            <div
              className="fr2-bg-type"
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
              className="fr2-bg"
              style={{
                filter: `blur(${bgBlur.toFixed(2)}px) contrast(1.04)`,
                transform: `scale(${1 + (1 - focus) * 0.04})`,
                transition: ringTrans,
              }}
            />
          )}

          <div
            className="fr2-fg"
            style={{
              filter: `blur(${fgBlur.toFixed(2)}px)`,
              transform: `scale(${1 + focus * 0.03})`,
              transition: ringTrans,
            }}
          >
            <span className="fr2-fg-k">f/1.4 · 50mm</span>
            <span className="fr2-fg-h">
              {cn ? "清晰的层次" : "Plane of Focus"}
            </span>
          </div>

          <div
            className={locked ? "fr2-reticle is-locked" : "fr2-reticle"}
            aria-hidden
          />

          <div className="fr2-hud">
            <span>{distLabel}</span>
            <span className={locked ? "fr2-badge is-locked" : "fr2-badge"}>
              {locked
                ? fgLocked
                  ? cn
                    ? "前景合焦"
                    : "FG LOCKED"
                  : cn
                    ? "远景合焦"
                    : "BG LOCKED"
                : cn
                  ? "对焦中"
                  : "FOCUSING"}
            </span>
          </div>
        </div>

        <div className="fr2-controls">
          <div
            role="slider"
            tabIndex={0}
            aria-label={cn ? "光学对焦环" : "Focus ring"}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(focus * 100)}
            aria-valuetext={distLabel}
            className="fr2-ring"
            onPointerDown={(e) => {
              if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
              if (e.isTrusted && e.currentTarget.isConnected)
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
                Math.min(
                  1,
                  startVal.current - (e.clientX - startX.current) / w,
                ),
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
              className="fr2-ticks"
              style={{
                transform: `translateX(${(0.5 - focus) * 30}cqw)`,
                transition: dragging
                  ? "none"
                  : `transform ${ms}ms var(--settle)`,
              }}
              aria-hidden
            >
              {Array.from({ length: 49 }, (_, i) => {
                const distCenter = Math.abs(i - 24) / 24;
                const major = i % 6 === 0;
                return (
                  <span
                    key={i}
                    className="fr2-tick"
                    style={{
                      height: major ? "72%" : "38%",
                      opacity: Math.max(0.14, 0.85 - distCenter * 0.72),
                    }}
                  />
                );
              })}
            </div>
            <div className="fr2-needle" aria-hidden />
          </div>

          <div className="fr2-foot">
            <div className="fr2-presets">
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
            <span className="fr2-dist" aria-live="polite">
              {distLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
