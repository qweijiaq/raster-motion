"use client";
import React, { useState } from "react";

export function CompassNeedleOrientDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 560,
  overshoot = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [angle, setAngle] = useState(0);
  const shown = ((angle % 360) + 360) % 360;

  function aim(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const deg =
      (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90;
    if (Math.hypot(e.clientY - cy, e.clientX - cx) > 4)
      setAngle(
        (prev) => prev + ((((Math.round(deg) - prev) % 360) + 540) % 360) - 180,
      );
  }

  return (
    <div
      className="rm-cno"
      data-craft="compass-needle-orient"
      data-wave=""
      data-still={reducedMotion}
      data-dark={dark ? "true" : undefined}
      style={{ "--cno-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-cno{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-cno[data-dark="true"],[data-theme="dark"] .rm-cno{background:#111112;color:#F4F4F5}
        .rm-cno *{box-sizing:border-box}
        .cno-dial{width:42cqw;height:42cqw;border-radius:50%;background:#FFFFFF;border:1cqw solid #18181B;box-shadow:0 2cqw 4cqw rgba(0,0,0,.14);display:grid;place-items:center;cursor:crosshair}
        .rm-cno[data-dark="true"] .cno-dial,[data-theme="dark"] .rm-cno .cno-dial{background:#1E1E20;border-color:#F4F4F5}
        .cno-lbl{font-size:2.76cqw;color:var(--sub);font-weight:600}
        .cno-lbl b{color:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-cno *{transition:none!important}}
      .cno-dial[role=slider]{cursor:crosshair}.cno-dial:focus-visible{box-shadow:0 0 0 1.4cqw var(--tone)}.cno-lbl b{display:inline-block;min-width:8.2cqw;text-align:right}
`}</style>
      <div
        className="cno-dial"
        role="slider"
        tabIndex={0}
        aria-label={cn ? "方位角" : "Heading"}
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={shown}
        aria-valuetext={shown + "°"}
        data-region=""
        onPointerDown={(e) => {
          if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
          aim(e);
        }}
        onPointerMove={aim}
        onKeyDown={(e) => {
          if (
            ![
              "Home",
              "End",
              "ArrowUp",
              "ArrowDown",
              "ArrowLeft",
              "ArrowRight",
            ].includes(e.key)
          )
            return;
          e.stopPropagation();
          e.preventDefault();
          const step =
            (e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 1) *
            (e.shiftKey ? 1 : 15);
          const delta =
            e.key === "Home" ? -shown : e.key === "End" ? 359 - shown : step;
          setAngle((a) => a + ((delta + 540) % 360) - 180);
        }}
      >
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden>
          <text
            x="50"
            y="16"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="#E0311F"
          >
            N
          </text>
          <text x="50" y="90" textAnchor="middle" fontSize="8" fill="#8E8E93">
            S
          </text>
          <text x="12" y="53" textAnchor="middle" fontSize="8" fill="#8E8E93">
            W
          </text>
          <text x="88" y="53" textAnchor="middle" fontSize="8" fill="#8E8E93">
            E
          </text>
          <g
            style={{
              transformOrigin: "50px 50px",
              transform: `rotate(${angle}deg)`,
              transition: `transform var(--cno-ms) cubic-bezier(.18,${1 + overshoot / 95},.27,1)`,
            }}
          >
            <polygon points="50,18 55,50 45,50" fill="#E0311F" />
            <polygon points="50,82 55,50 45,50" fill="currentColor" />
            <circle
              cx="50"
              cy="50"
              r="3.2"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="1.5"
            />
          </g>
        </svg>
      </div>
      <div className="cno-lbl">
        <b>{shown}°</b> ·{" "}
        {cn ? "移动指针牵引磁针" : "Move pointer to steer needle"}
      </div>
    </div>
  );
}
