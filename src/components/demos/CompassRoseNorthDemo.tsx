"use client";
import React, { useRef, useState } from "react";

const HEADINGS = [
  { label: "N", deg: 0 },
  { label: "E", deg: 90 },
  { label: "S", deg: 180 },
  { label: "W", deg: 270 },
];

export function CompassRoseNorthDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 560,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dialRef = useRef<HTMLDivElement>(null);
  const ms = reducedMotion ? 0 : Math.max(160, Math.round(duration / speedScale));

  function updateAngle(e: React.PointerEvent<HTMLDivElement>) {
    const el = dialRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const rad = Math.atan2(e.clientX - cx, -(e.clientY - cy));
    const deg = Math.round(((rad * 180) / Math.PI + 360) % 360);
    setAngle(deg);
  }

  const label =
    angle < 23 || angle >= 338 ? "N" : angle < 113 ? "E" : angle < 203 ? "S" : "W";

  return (
    <div
      className="rm-crn"
      data-craft="compass-rose-north"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-crn{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-crn,.rm-crn[data-dark='true']){background:#111113;color:#F4F4F5}
        .crn-head{display:flex;align-items:baseline;gap:1.6cqw}
        .crn-head b{font:700 3.6cqw/1 ui-monospace,monospace;color:#E0311F}
        .crn-head small{font:650 1.7cqw ui-monospace,monospace;color:#71717A}
        .crn-dial{position:relative;width:30cqw;height:30cqw;border-radius:50%;background:#fff;box-shadow:0 20px 38px -18px rgba(0,0,0,.24),inset 0 0 0 1px rgba(24,24,27,.12),inset 0 0 0 6px rgba(24,24,27,.03);display:grid;place-items:center;cursor:grab;touch-action:none}
        :is([data-theme='dark'] .rm-crn,.rm-crn[data-dark='true']) .crn-dial{background:#1A1A1E;box-shadow:0 20px 40px -18px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.14),inset 0 0 0 6px rgba(255,255,255,.03)}
        .crn-dial:active{cursor:grabbing}
        .crn-card{position:absolute;font:700 1.75cqw ui-monospace,monospace;color:#71717A}
        .crn-card.is-n{top:2.2cqw;left:50%;transform:translateX(-50%);color:#E0311F}
        .crn-card.is-s{bottom:2.2cqw;left:50%;transform:translateX(-50%)}
        .crn-card.is-e{right:2.6cqw;top:50%;transform:translateY(-50%)}
        .crn-card.is-w{left:2.6cqw;top:50%;transform:translateY(-50%)}
        .crn-needle{position:relative;width:2.6cqw;height:21cqw;transition:transform var(--ms) cubic-bezier(.34,1.4,.64,1)}
        .crn-needle.is-drag{transition:none}
        .crn-needle i{position:absolute;left:50%;top:0;transform:translateX(-50%);width:0;height:0;border-left:1.3cqw solid transparent;border-right:1.3cqw solid transparent;border-bottom:10.5cqw solid #E0311F}
        .crn-needle b{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:0;height:0;border-left:1.3cqw solid transparent;border-right:1.3cqw solid transparent;border-top:10.5cqw solid currentColor;opacity:.72}
        .crn-hub{position:absolute;width:2.4cqw;height:2.4cqw;border-radius:50%;background:#18181B;box-shadow:0 0 0 2px #fff}
        :is([data-theme='dark'] .rm-crn,.rm-crn[data-dark='true']) .crn-hub{background:#F4F4F5;box-shadow:0 0 0 2px #1A1A1E}
        .crn-row{display:flex;gap:1.3cqw}
        .crn-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.8cqw 2cqw;border-radius:99px;font:650 1.65cqw ui-monospace,monospace;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-crn,.rm-crn[data-dark='true']) .crn-row button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .crn-row button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}
      `}</style>

      <div className="crn-head">
        <b>{String(angle).padStart(3, "0")}°</b>
        <small>{label} · {lang === "zh" ? "拖拽或归北" : "DRAG OR NORTH"}</small>
      </div>

      <div
        ref={dialRef}
        className="crn-dial"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          updateAngle(e);
        }}
        onPointerMove={(e) => {
          if (dragging) updateAngle(e);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <span className="crn-card is-n">N</span>
        <span className="crn-card is-e">E</span>
        <span className="crn-card is-s">S</span>
        <span className="crn-card is-w">W</span>
        <div
          className={"crn-needle" + (dragging ? " is-drag" : "")}
          style={{ transform: `rotate(${angle}deg)` }}
          aria-hidden
        >
          <i />
          <b />
        </div>
        <i className="crn-hub" aria-hidden />
      </div>

      <div className="crn-row">
        {HEADINGS.map((h) => (
          <button
            key={h.label}
            type="button"
            aria-pressed={angle === h.deg}
            onClick={() => setAngle(h.deg)}
          >
            {h.label} · {h.deg}°
          </button>
        ))}
      </div>
    </div>
  );
}
