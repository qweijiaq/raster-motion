"use client";
import React, { useRef, useState } from "react";

export function SlideToUnlockDemo({
  lang = "zh",
  sceneId = "confirm",
  duration = 420,
  threshold = 86,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  threshold?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const alert = sceneId === "alert";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const [done, setDone] = useState(false);
  const [dragP, setDragP] = useState<number | null>(null);
  const startRef = useRef<{ x: number; span: number } | null>(null);

  const p = dragP !== null ? dragP : done ? 1 : 0;
  const maxTx = 50; // track 66cqw - thumb 12cqw - pad 4cqw
  const tx = p * maxTx;

  return (
    <div
      className="rm-stu"
      data-craft="slide-to-unlock"
      data-still={reducedMotion}
      data-alert={alert}
    >
      <style>{`
        .rm-stu{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-stu{background:#111112;color:#F4F4F5}
        .rm-stu *{box-sizing:border-box}
        .stu-track{position:relative;width:66cqw;height:16cqw;border-radius:99px;background:#FFFFFF;padding:2cqw;box-shadow:0 2cqw 4.2cqw -1.6cqw rgba(0,0,0,.1),inset 0 .4cqw 1cqw rgba(0,0,0,.04);overflow:hidden;display:flex;align-items:center;justify-content:center}
        [data-theme="dark"] .stu-track{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2cqw 4.4cqw -1.6cqw rgba(0,0,0,.55)}
        .stu-fill{position:absolute;left:0;top:0;bottom:0;background:rgba(24,24,27,.07);pointer-events:none}
        .rm-stu[data-alert="true"] .stu-fill{background:rgba(224,49,31,.12)}
        .stu-track[data-done="true"] .stu-fill{background:#18181B}
        .rm-stu[data-alert="true"] .stu-track[data-done="true"] .stu-fill{background:#E0311F}
        .stu-label{position:relative;z-index:1;font-size:3.13cqw;font-weight:580;letter-spacing:.06em;pointer-events:none;transition:opacity 180ms ease,color 180ms ease}
        .stu-track[data-done="true"] .stu-label{color:#FFFFFF}
        .stu-thumb{appearance:none;border:0;position:absolute;left:2cqw;top:2cqw;width:12cqw;height:12cqw;border-radius:50%;background:#18181B;color:#FFFFFF;display:grid;place-items:center;cursor:grab;touch-action:none;z-index:2;box-shadow:0 1cqw 2.4cqw -0.4cqw rgba(0,0,0,.28)}
        .rm-stu[data-alert="true"] .stu-thumb{background:#E0311F}
        .stu-thumb:active{cursor:grabbing}
        .stu-reset{appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-size:2.72cqw;font-weight:560;opacity:.7;cursor:pointer;padding:1.48cqw 1.6cqw;border-radius:99px;transition:opacity 160ms ease}
        .stu-reset:hover{opacity:1}
        @media(prefers-reduced-motion:reduce){.rm-stu *{transition:none!important}}
      `}</style>

      <div className="stu-track" data-done={done}>
        <div
          className="stu-fill"
          style={{
            width: `${done ? 100 : (p * 100).toFixed(1)}%`,
            transition:
              dragP !== null
                ? "none"
                : `width ${ms}ms var(--settle), background-color 220ms ease`,
          }}
          aria-hidden
        />
        <span
          className="stu-label"
          style={{
            opacity: done ? 1 : Math.max(0, 0.56 - p * 0.9),
          }}
        >
          {done
            ? lang === "zh"
              ? "已确认发布"
              : "CONFIRMED"
            : lang === "zh"
              ? "向右滑动确认"
              : "SLIDE TO CONFIRM"}
        </span>

        <button
          type="button"
          role="slider"
          aria-label={lang === "zh" ? "滑动确认" : "Slide to confirm"}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(p * 100)}
          className="stu-thumb"
          data-region=""
          onKeyDown={(e) => {
            if (
              ["ArrowRight", "End", "ArrowLeft", "Home", "Escape"].includes(
                e.key,
              )
            ) {
              e.preventDefault();
              setDragP(null);
              setDone(e.key === "End" || e.key === "ArrowRight");
            }
          }}
          style={{
            transform: `translateX(${tx.toFixed(2)}cqw)`,
            transition:
              dragP !== null ? "none" : `transform ${ms}ms var(--settle)`,
          }}
          onPointerDown={(e) => {
            if (done) return;
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            const trackW = e.currentTarget.parentElement?.offsetWidth ?? 260;
            startRef.current = {
              x: e.clientX,
              span: Math.max(80, trackW * (maxTx / 66)),
            };
          }}
          onPointerMove={(e) => {
            const s = startRef.current;
            if (!s) return;
            const next = Math.max(0, Math.min(1, (e.clientX - s.x) / s.span));
            setDragP(next);
          }}
          onPointerUp={() => {
            const s = startRef.current;
            startRef.current = null;
            if (!s) return;
            if (dragP !== null && dragP * 100 >= threshold) {
              setDone(true);
            }
            setDragP(null);
          }}
          onPointerCancel={() => {
            startRef.current = null;
            setDragP(null);
          }}
          onClick={(e) => {
            if (!e.detail) setDone((v) => !v);
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            {done ? (
              <path d="M3.5 8.5l3 3 6-6.5" />
            ) : (
              <path d="M6 3.5l4.5 4.5L6 12.5" />
            )}
          </svg>
        </button>
      </div>

      <button
        type="button"
        className="stu-reset"
        inert={!done}
        disabled={!done}
        onClick={() => setDone(false)}
      >
        {done ? (lang === "zh" ? "重置滑块" : "Reset") : "\u00A0"}
      </button>
    </div>
  );
}
