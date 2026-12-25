"use client";
import React, { useEffect, useRef, useState } from "react";

const DIRS = [
  { l: "N", deg: 0 },
  { l: "E", deg: 90 },
  { l: "S", deg: 180 },
  { l: "W", deg: 270 },
];

export function CompassRoseNorthDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 520,
  overshoot = 15,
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
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const stateRef = useRef({ x: 0, v: 0 });
  const rafRef = useRef<number | null>(null);

  const stop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => stop, []);

  function springTo(target: number) {
    stop();
    if (reducedMotion) {
      stateRef.current = { x: target, v: 0 };
      setAngle(target);
      return;
    }
    const stiffness = 240 * speedScale;
    const damping = Math.max(8, 28 - overshoot * 0.65);
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      const s = stateRef.current;
      const a = -stiffness * (s.x - target) - damping * s.v;
      s.v += a * dt;
      s.x += s.v * dt;
      setAngle(s.x);
      if (Math.abs(s.x - target) < 0.25 && Math.abs(s.v) < 0.8) {
        s.x = target;
        s.v = 0;
        setAngle(target);
        rafRef.current = null;
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }

  function pointerDeg(e: React.PointerEvent<SVGSVGElement>) {
    const r = svgRef.current!.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    return (Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180) / Math.PI;
  }

  const norm = ((Math.round(angle) % 360) + 360) % 360;
  const activeIdx = DIRS.reduce(
    (best, d, i) => {
      const dist = (a: number) => Math.min(Math.abs(norm - a), 360 - Math.abs(norm - a));
      return dist(d.deg) < dist(DIRS[best].deg) ? i : best;
    },
    0,
  );

  return (
    <div
      className="rm-crn"
      data-craft="compass-rose-north"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": duration + "ms" } as React.CSSProperties}
    >
      <style>
        {`.rm-crn{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-crn,.rm-crn[data-dark='true']){background:#111112;color:#F4F4F5}.crn-svg{width:30cqw;height:30cqw;cursor:grab;touch-action:none}.crn-svg:active{cursor:grabbing}.crn-read{font:650 2.1cqw ui-monospace,monospace;font-variant-numeric:tabular-nums;opacity:.7}.crn-row{display:flex;gap:2cqw}.crn-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1cqw 2.8cqw;border-radius:99px;font:650 2.1cqw ui-monospace,monospace;cursor:pointer}.crn-row button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}`}
      </style>
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        className="crn-svg"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          stop();
          setDragging(true);
          const d = pointerDeg(e);
          stateRef.current = { x: d, v: 0 };
          setAngle(d);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          const d = pointerDeg(e);
          stateRef.current = { x: d, v: 0 };
          setAngle(d);
        }}
        onPointerUp={() => {
          if (!dragging) return;
          setDragging(false);
          const snapped = Math.round(stateRef.current.x / 90) * 90;
          springTo(snapped);
        }}
        onPointerCancel={() => setDragging(false)}
      >
        <circle cx="50" cy="50" r="44" fill="#fff" stroke="#18181B" strokeWidth="2.4" />
        {[0, 90, 180, 270].map((d) => (
          <line key={d} x1="50" y1="8" x2="50" y2="14" stroke="#18181B" strokeWidth="2" transform={`rotate(${d} 50 50)`} />
        ))}
        <g style={{ transformOrigin: "50px 50px", transform: `rotate(${angle.toFixed(2)}deg)` }}>
          <polygon points="50,14 58,50 42,50" fill="#E0311F" />
          <polygon points="50,86 58,50 42,50" fill="#18181B" />
          <circle cx="50" cy="50" r="4" fill="#fff" stroke="#18181B" strokeWidth="1.5" />
        </g>
      </svg>
      <div className="crn-read">{String(norm).padStart(3, "0")}°</div>
      <div className="crn-row">
        {DIRS.map((d, i) => (
          <button
            key={d.l}
            type="button"
            aria-pressed={i === activeIdx}
            onClick={() => springTo(d.deg)}
          >
            {d.l} · {d.deg}°
          </button>
        ))}
      </div>
    </div>
  );
}
