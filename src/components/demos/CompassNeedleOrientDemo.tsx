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
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [angle, setAngle] = useState(0);
  void overshoot;

  function aim(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const deg = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90;
    setAngle(Math.round(deg));
  }

  return (
    <div
      className="rm-cno"
      data-dark={dark ? "true" : undefined}
      onPointerMove={aim}
      onPointerLeave={() => setAngle(0)}
      style={{ "--cno-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-cno{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-cno[data-dark="true"],[data-theme="dark"] .rm-cno{background:#111112;color:#F4F4F5}
        .rm-cno *{box-sizing:border-box}
        .cno-dial{width:42cqw;height:42cqw;border-radius:50%;background:#FFFFFF;border:1cqw solid #18181B;box-shadow:0 2cqw 4cqw rgba(0,0,0,.14);display:grid;place-items:center;cursor:crosshair}
        .rm-cno[data-dark="true"] .cno-dial,[data-theme="dark"] .rm-cno .cno-dial{background:#1E1E20;border-color:#F4F4F5}
        .cno-lbl{font-size:2.1cqw;color:#8E8E93;font-weight:600}
        .cno-lbl b{color:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-cno *{transition:none!important}}
      `}</style>
      <div className="cno-dial" onClick={() => setAngle((a) => (a + 45) % 360)}>
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden>
          <text x="50" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#E0311F">N</text>
          <text x="50" y="90" textAnchor="middle" fontSize="8" fill="#8E8E93">S</text>
          <text x="12" y="53" textAnchor="middle" fontSize="8" fill="#8E8E93">W</text>
          <text x="88" y="53" textAnchor="middle" fontSize="8" fill="#8E8E93">E</text>
          <g style={{ transformOrigin: "50px 50px", transform: `rotate(${angle}deg)`, transition: `transform var(--cno-ms) cubic-bezier(.34,1.5,.64,1)` }}>
            <polygon points="50,18 55,50 45,50" fill="#E0311F" />
            <polygon points="50,82 55,50 45,50" fill="#27272A" />
            <circle cx="50" cy="50" r="3.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
      <div className="cno-lbl"><b>{((angle % 360) + 360) % 360}°</b> · {cn ? "移动指针牵引磁针" : "Move pointer to steer needle"}</div>
    </div>
  );
}
