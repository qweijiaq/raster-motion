"use client";
import React, { useRef, useState } from "react";

export function ScrubberBarDemo({
  lang = "zh",
  sceneId = "light",
  duration = 280,
  fine = 50,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  fine?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));

  const [pct, setPct] = useState(38);
  const [dragging, setDragging] = useState(false);
  const [scrubMode, setScrubMode] = useState<"normal" | "fine">("normal");
  const startRef = useRef<{
    x: number;
    y: number;
    pct: number;
    saved: number;
  } | null>(null);

  const totalSec = 214;
  const curSec = Math.round((pct / 100) * totalSec);
  const fmt = (s: number) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div
      className="rm-sb"
      data-craft="scrubber-bar"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-sb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-sb[data-dark="true"],[data-theme="dark"] .rm-sb{background:#111112;color:#F4F4F5}
        .rm-sb *{box-sizing:border-box}
        .sb-card{width:68cqw;background:#FFFFFF;border-radius:3.4cqw;padding:4.6cqw 4.8cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;gap:3.4cqw}
        .rm-sb[data-dark="true"] .sb-card,[data-theme="dark"] .rm-sb .sb-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .sb-head{display:flex;align-items:baseline;justify-content:space-between;gap:2cqw}
        .sb-head strong{font-size:3.36cqw;font-weight:640;letter-spacing:-.01em}
        .sb-badge{font-size:2.52cqw;font-weight:600;letter-spacing:.06em;padding:.4cqw 1.3cqw;border-radius:99px;background:rgba(128,128,128,.12);color:inherit;transition:background-color 180ms ease,color 180ms ease}
        .sb-badge[data-fine="true"]{background:#E0311F;color:#FFFFFF}
        .sb-hit{position:relative;padding:3.1cqw 0;cursor:ew-resize;touch-action:none}
        .sb-track{position:relative;height:1.4cqw;border-radius:99px;background:rgba(128,128,128,.18);transition:height 220ms var(--settle),transform 220ms var(--settle)}
        .sb-hit[data-drag="true"] .sb-track{height:2.4cqw}
        .sb-fill{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:#18181B;transition:background-color 180ms ease}
        .rm-sb[data-dark="true"] .sb-fill,[data-theme="dark"] .rm-sb .sb-fill{background:#F4F4F5}
        .sb-hit[data-fine="true"] .sb-fill{background:#E0311F}
        .sb-thumb{position:absolute;top:50%;width:3.8cqw;height:3.8cqw;border-radius:50%;background:#FFFFFF;border:1px solid rgba(0,0,0,.08);box-shadow:0 .6cqw 1.6cqw rgba(0,0,0,.22);transform:translate(-50%,-50%) scale(0);transition:transform 200ms var(--settle)}
        .sb-hit:hover .sb-thumb,.sb-hit[data-drag="true"] .sb-thumb{transform:translate(-50%,-50%) scale(1)}
        .sb-hit[data-drag="true"] .sb-thumb{transform:translate(-50%,-50%) scale(1.18)}
        .sb-times{display:flex;justify-content:space-between;font-size:2.72cqw;opacity:.7;font-weight:520}
        @media(prefers-reduced-motion:reduce){.rm-sb *{transition:none!important}}
      `}</style>

      <div className="sb-card">
        <div className="sb-head">
          <strong>{lang === "zh" ? "精密时间轴" : "Precision Scrubber"}</strong>
          <span className="sb-badge" data-fine={scrubMode === "fine"}>
            {scrubMode === "fine"
              ? lang === "zh"
                ? "微调 0.25×"
                : "FINE 0.25×"
              : lang === "zh"
                ? "下拉微调"
                : "1.0× SPEED"}
          </span>
        </div>

        <div
          role="slider"
          tabIndex={0}
          aria-label={lang === "zh" ? "播放进度" : "Playback progress"}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          className="sb-hit"
          data-region=""
          data-drag={dragging}
          data-fine={scrubMode === "fine"}
          onPointerDown={(e) => {
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            const rect = e.currentTarget.getBoundingClientRect();
            const direct = Math.max(
              0,
              Math.min(100, ((e.clientX - rect.left) / rect.width) * 100),
            );
            setPct(direct);
            startRef.current = {
              x: e.clientX,
              y: e.clientY,
              pct: direct,
              saved: pct,
            };
            setDragging(true);
            setScrubMode("normal");
          }}
          onPointerMove={(e) => {
            const s = startRef.current;
            if (!s) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const dy = e.clientY - s.y;
            const isFine = Math.abs(dy) > fine * 0.7;
            setScrubMode(isFine ? "fine" : "normal");
            const factor = isFine ? 0.25 : 1;
            const dx = e.clientX - s.x;
            const next = Math.max(
              0,
              Math.min(100, s.pct + (dx / rect.width) * 100 * factor),
            );
            s.x = e.clientX;
            s.pct = next;
            setPct(next);
          }}
          onPointerUp={() => {
            startRef.current = null;
            setDragging(false);
            setScrubMode("normal");
          }}
          onPointerCancel={() => {
            if (startRef.current) setPct(startRef.current.saved);
            startRef.current = null;
            setDragging(false);
            setScrubMode("normal");
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && startRef.current) {
              e.stopPropagation();
              setPct(startRef.current.saved);
              startRef.current = null;
              setDragging(false);
              setScrubMode("normal");
              return;
            }
            if (e.key === "Home" || e.key === "End") {
              e.preventDefault();
              setPct(e.key === "Home" ? 0 : 100);
              return;
            }
            if (e.key === "ArrowRight") {
              e.preventDefault();
              setPct((v) => Math.min(100, v + 5));
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              setPct((v) => Math.max(0, v - 5));
            }
          }}
        >
          <div className="sb-track">
            <div
              className="sb-fill"
              style={{
                width: `${pct.toFixed(2)}%`,
                transition: dragging ? "none" : `width ${ms}ms var(--settle)`,
              }}
            />
            <span
              className="sb-thumb"
              style={{
                left: `${pct.toFixed(2)}%`,
                transition: dragging
                  ? "transform 200ms var(--settle)"
                  : `left ${ms}ms var(--settle), transform 200ms var(--settle)`,
              }}
              aria-hidden
            />
          </div>
        </div>

        <div className="sb-times">
          <span>{fmt(curSec)}</span>
          <span>-{fmt(totalSec - curSec)}</span>
        </div>
      </div>
    </div>
  );
}
