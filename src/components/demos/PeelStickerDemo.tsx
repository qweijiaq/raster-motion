"use client";
import React, { useRef, useState } from "react";

export function PeelStickerDemo({
  lang = "zh",
  sceneId = "foil",
  duration = 460,
  sheen = 70,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  sheen?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const light = sceneId === "paper";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const [peeled, setPeeled] = useState(false);
  const [hover, setHover] = useState(false);
  const [dragP, setDragP] = useState<number | null>(null);
  const startRef = useRef<{ x: number; y: number; was: boolean } | null>(null);

  const p = dragP !== null ? dragP : peeled ? 1 : hover ? 0.16 : 0;
  const clipPct = Math.min(100, p * 100);
  const trans =
    dragP !== null
      ? "none"
      : `clip-path ${ms}ms var(--settle), transform ${ms}ms var(--settle), opacity ${Math.round(ms * 0.7)}ms ease`;

  return (
    <div
      className="rm-ps"
      data-craft="peel-sticker"
      data-still={reducedMotion}
      data-light={light}
      style={{ "--ps-sheen": (sheen / 100).toFixed(2) } as React.CSSProperties}
    >
      <style>{`
        .rm-ps{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-ps{background:#111112;color:#F4F4F5}
        .rm-ps *{box-sizing:border-box}
        .ps-stage{position:relative;width:44cqw;height:44cqw;display:grid;place-items:center}
        .ps-hidden{position:absolute;inset:0;border-radius:50%;border:2px dashed rgba(224,49,31,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.8cqw;color:#E0311F;background:#FFFFFF;box-shadow:inset 0 .6cqw 1.8cqw rgba(0,0,0,.05)}
        [data-theme="dark"] .ps-hidden{background:#1A1A1C}
        .ps-hidden strong{font-size:4.4cqw;font-weight:700;letter-spacing:.08em}
        .ps-hidden span{font-size:2.64cqw;letter-spacing:.12em;opacity:.75;font-weight:600}
        .ps-sticker{appearance:none;border:0;padding:0;position:absolute;inset:0;border-radius:50%;cursor:grab;touch-action:none;overflow:hidden;background:#18181B;color:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1cqw;box-shadow:0 2.2cqw 4.2cqw -1.4cqw rgba(0,0,0,.28),0 .4cqw 1cqw rgba(0,0,0,.1)}
        .rm-ps[data-light="true"] .ps-sticker{background:#FFFFFF;color:#18181B;border:1px solid rgba(0,0,0,.07);box-shadow:0 2.2cqw 4.2cqw -1.4cqw rgba(0,0,0,.16),0 .4cqw 1cqw rgba(0,0,0,.05)}
        .ps-sticker:active{cursor:grabbing}
        .ps-sticker svg{width:17cqw;height:17cqw;opacity:.85}
        .ps-sticker strong{font-size:3.29cqw;font-weight:650;letter-spacing:.18em}
        .ps-sticker small{font-size:2.48cqw;opacity:.7;letter-spacing:.12em}
        .ps-sheen{position:absolute;inset:-20%;pointer-events:none;background:linear-gradient(125deg,transparent 35%,rgba(255,255,255,calc(var(--ps-sheen) * .35)) 50%,transparent 65%);transition:transform 420ms var(--settle)}
        .rm-ps[data-light="true"] .ps-sheen{background:linear-gradient(125deg,transparent 35%,rgba(0,0,0,calc(var(--ps-sheen) * .06)) 50%,transparent 65%)}
        .ps-curl{position:absolute;left:0;right:0;bottom:0;height:6cqw;border-radius:50%;pointer-events:none;background:linear-gradient(180deg,#E4E4E7,#FFFFFF 55%,#D4D4D8);box-shadow:0 1cqw 2cqw rgba(0,0,0,.22);opacity:0}
        @media(prefers-reduced-motion:reduce){.rm-ps *{transition:none!important}}
      `}</style>

      <div className="ps-stage">
        <div className="ps-hidden" aria-hidden={!peeled}>
          <strong>2026</strong>
          <span>{lang === "zh" ? "点击贴回" : "TAP TO STICK"}</span>
        </div>

        <button
          type="button"
          className="ps-sticker"
          aria-pressed={peeled}
          aria-label={
            peeled
              ? lang === "zh"
                ? "重新贴回徽章"
                : "Re-stick collector badge"
              : lang === "zh"
                ? "揭开收藏徽章"
                : "Peel off collector badge"
          }
          style={{
            clipPath: `inset(0 0 ${clipPct.toFixed(2)}% 0 round 50%)`,
            transform: `translateY(${(-p * 6).toFixed(2)}cqw) scale(${(1 - p * 0.06).toFixed(3)})`,
            opacity: peeled ? 0 : 1,
            transition: trans,
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setHover(true);
          }}
          onPointerLeave={() => {
            if (dragP === null) setHover(false);
          }}
          onPointerDown={(e) => {
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            startRef.current = { x: e.clientX, y: e.clientY, was: peeled };
          }}
          onPointerMove={(e) => {
            const s = startRef.current;
            if (!s) return;
            const dy = s.y - e.clientY;
            if (Math.abs(dy) > 4) {
              const span = Math.max(80, e.currentTarget.offsetHeight * 0.9);
              const next = s.was
                ? Math.max(0, Math.min(1, 1 - dy / span))
                : Math.max(0, Math.min(1, dy / span));
              setDragP(next);
            }
          }}
          onPointerUp={(e) => {
            const s = startRef.current;
            startRef.current = null;
            if (!s) return;
            const moved = Math.hypot(e.clientX - s.x, e.clientY - s.y);
            if (moved < 6) setPeeled(!s.was);
            else if (dragP !== null) setPeeled(dragP >= 0.42);
            setDragP(null);
            setHover(false);
          }}
          onPointerCancel={() => {
            startRef.current = null;
            setDragP(null);
            setHover(false);
          }}
          onClick={(e) => {
            if (!e.detail) setPeeled((v) => !v);
          }}
        >
          <svg
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden
          >
            <circle cx="32" cy="32" r="24" />
            <circle cx="32" cy="32" r="16" strokeDasharray="3 3" />
            <circle cx="32" cy="32" r="5" fill="#E0311F" stroke="none" />
          </svg>
          <strong>SWISS</strong>
          <small>№ 01</small>
          <span
            className="ps-sheen"
            style={{
              transform: `translateX(${hover || p > 0.05 ? 18 : -24}%)`,
            }}
            aria-hidden
          />
        </button>

        {p > 0.02 && p < 0.98 && (
          <div
            className="ps-curl"
            style={{
              opacity: Math.sin(p * Math.PI).toFixed(2),
              bottom: `calc(${clipPct.toFixed(2)}% - 2.6cqw)`,
              transform: `scaleX(${(0.75 + Math.sin(p * Math.PI) * 0.25).toFixed(3)})`,
            }}
            aria-hidden
          />
        )}
      </div>
    </div>
  );
}
