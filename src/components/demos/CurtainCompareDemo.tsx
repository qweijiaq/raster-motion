"use client";
import React, { useRef, useState } from "react";

export function CurtainCompareDemo({
  lang = "zh",
  sceneId = "blueprint",
  duration = 360,
  snap = 50,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  snap?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const darkroom = sceneId === "darkroom";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [pos, setPos] = useState(snap);
  const [dragging, setDragging] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const updatePos = (clientX: number) => {
    const el = boxRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const next = Math.max(
      6,
      Math.min(94, ((clientX - r.left) / r.width) * 100),
    );
    setPos(next);
  };

  return (
    <div
      className="rm-cc"
      data-craft="curtain-compare"
      data-still={reducedMotion}
      data-darkroom={darkroom}
    >
      <style>{`
        .rm-cc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-cc{background:#111112;color:#F4F4F5}
        .rm-cc *{box-sizing:border-box}
        .cc-frame{position:relative;width:66cqw;height:44cqw;border-radius:3.2cqw;overflow:hidden;border:1px solid rgba(0,0,0,.065);box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.14),0 .4cqw 1cqw rgba(0,0,0,.05);cursor:ew-resize;touch-action:none;background:#FFFFFF}
        :is([data-theme="dark"] [data-craft="curtain-compare"],[data-craft="curtain-compare"][data-dark="true"]) .cc-frame{background:#1A1A1E;border-color:rgba(255,255,255,.12);box-shadow:0 18px 36px -18px rgba(0,0,0,.72)}
        .cc-layer{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
        .cc-line{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:#FFFFFF;box-shadow:0 0 1.4cqw rgba(0,0,0,.22);pointer-events:none;z-index:4}
        .cc-handle{position:absolute;top:50%;width:7.2cqw;height:7.2cqw;margin-left:-3.6cqw;margin-top:-3.6cqw;border-radius:50%;background:rgba(255,255,255,.94);color:#18181B;border:1px solid rgba(0,0,0,.08);box-shadow:0 1cqw 2.4cqw rgba(0,0,0,.2);display:grid;place-items:center;z-index:5;pointer-events:none;transition:transform 180ms var(--settle)}
        .cc-frame[data-drag="true"] .cc-handle{transform:scale(1.12)}
        .cc-presets{display:flex;gap:1.1cqw}
        .cc-presets button{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2.1cqw;border-radius:99px;cursor:pointer;transition:background-color 160ms ease,color 160ms ease,transform 140ms ease}
        .cc-presets button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        [data-theme="dark"] .cc-presets button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        .cc-presets button:active{transform:scale(.94)}
        @media(prefers-reduced-motion:reduce){.rm-cc *{transition:none!important}}
      `}</style>

      <div
        ref={boxRef}
        role="slider"
        tabIndex={0}
        aria-label={lang === "zh" ? "对比擦看滑块" : "Compare curtain slider"}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        className="cc-frame"
        data-drag={dragging}
        onPointerDown={(e) => {
          if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
          if (e.isTrusted && e.currentTarget.isConnected)
            e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          updatePos(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          updatePos(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            setPos((v) => Math.min(94, v + 6));
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            setPos((v) => Math.max(6, v - 6));
          }
        }}
      >
        {/* Base layer: Wireframe or Darkroom */}
        <svg
          className="cc-layer"
          viewBox="0 0 330 220"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <rect
            width="330"
            height="220"
            fill={darkroom ? "#141416" : "#FAFAFA"}
          />
          <g stroke={darkroom ? "#3F3F46" : "#E4E4E7"} strokeWidth="1">
            <line x1="66" y1="0" x2="66" y2="220" />
            <line x1="132" y1="0" x2="132" y2="220" />
            <line x1="198" y1="0" x2="198" y2="220" />
            <line x1="264" y1="0" x2="264" y2="220" />
            <line x1="0" y1="55" x2="330" y2="55" />
            <line x1="0" y1="110" x2="330" y2="110" />
            <line x1="0" y1="165" x2="330" y2="165" />
          </g>
          <circle
            cx="118"
            cy="110"
            r="62"
            fill="none"
            stroke={darkroom ? "#FFFFFF" : "#18181B"}
            strokeOpacity="0.28"
            strokeDasharray="4 4"
            strokeWidth="1.6"
          />
          <rect
            x="198"
            y="48"
            width="84"
            height="124"
            rx="4"
            fill="none"
            stroke={darkroom ? "#FFFFFF" : "#18181B"}
            strokeOpacity="0.28"
            strokeWidth="1.6"
          />
          <circle
            cx="198"
            cy="110"
            r="18"
            fill="none"
            stroke="#E0311F"
            strokeWidth="1.8"
            strokeDasharray="3 3"
          />
          <text
            x="24"
            y="196"
            fill={darkroom ? "#A1A1AA" : "#71717A"}
            fontSize="11"
            fontWeight="600"
            letterSpacing="2"
          >
            {darkroom ? "NEGATIVE" : "GRID / WIRE"}
          </text>
        </svg>

        {/* Clipped front layer: Finished Swiss Poster */}
        <svg
          className="cc-layer"
          viewBox="0 0 330 220"
          preserveAspectRatio="xMidYMid slice"
          style={{
            clipPath: `inset(0 ${(100 - pos).toFixed(2)}% 0 0)`,
            transition: dragging ? "none" : `clip-path ${ms}ms var(--settle)`,
          }}
          aria-hidden
        >
          <rect
            width="330"
            height="220"
            fill={darkroom ? "#FFFFFF" : "#18181B"}
          />
          <circle cx="118" cy="110" r="62" fill="#E0311F" />
          <rect
            x="198"
            y="48"
            width="84"
            height="124"
            rx="4"
            fill={darkroom ? "#18181B" : "#FFFFFF"}
          />
          <circle
            cx="198"
            cy="110"
            r="18"
            fill={darkroom ? "#FFFFFF" : "#18181B"}
          />
          <text
            x="24"
            y="196"
            fill={darkroom ? "#18181B" : "#FFFFFF"}
            fillOpacity="0.72"
            fontSize="11"
            fontWeight="600"
            letterSpacing="2"
          >
            {darkroom ? "POSITIVE" : "SWISS PRINT"}
          </text>
        </svg>

        <div
          className="cc-line"
          style={{
            left: `${pos.toFixed(2)}%`,
            transition: dragging ? "none" : `left ${ms}ms var(--settle)`,
          }}
        />
        <div
          className="cc-handle"
          style={{
            left: `${pos.toFixed(2)}%`,
            transition: dragging
              ? "transform 180ms var(--settle)"
              : `left ${ms}ms var(--settle), transform 180ms var(--settle)`,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M5 4L2 7l3 3M9 4l3 3-3 3" />
          </svg>
        </div>
      </div>

      <div className="cc-presets">
        {[20, 50, 80].map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={Math.abs(pos - v) < 3}
            onClick={() => setPos(v)}
          >
            {v}%
          </button>
        ))}
      </div>
    </div>
  );
}
