"use client";
import React, { useState } from "react";
export function WaterRippleRingDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  scale = 180,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  scale?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [point, set] = useState({ x: 0.5, y: 0.5, id: 0 });
  function ripple(e: React.MouseEvent<HTMLButtonElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const direct = e.detail > 0;
    set({
      x: direct ? (e.clientX - box.left) / box.width : 0.5,
      y: direct ? (e.clientY - box.top) / box.height : 0.5,
      id: point.id + 1,
    });
  }
  return (
    <div
      data-craft="water-ripple-ring"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.pondtouch{position:relative;width:84cqw;height:49cqw;overflow:hidden;mask-image:radial-gradient(ellipse closest-side,#000 75%,transparent 147%)}.pondtouch span{position:absolute}.pondtouch i,.pondtouch b{position:absolute;display:block;translate:-50% -50%;width:26cqw;height:26cqw;border-radius:50%;box-shadow:inset 0 0 0 .55cqw color-mix(in srgb,var(--accent) 60%,transparent);scale:var(--radius);opacity:.68}.pondtouch b{background:var(--accent);width:4cqw;height:4cqw;opacity:1}.pondtouch [data-active=true] i{animation:pond-ring calc(3.8*var(--tempo)) ease-out both}@keyframes pond-ring{from{scale:.1;opacity:.9}to{scale:calc(var(--gain)*1.55);opacity:0}}`}</style>

      <button
        type="button"
        className="pondtouch"
        onClick={ripple}
        aria-label={cn ? "点按产生涟漪" : "Create ripple"}
      >
        <span
          key={point.id}
          data-active={point.id > 0}
          style={
            {
              left: point.x * 100 + "%",
              top: point.y * 100 + "%",
              "--gain": scale / 100,
            } as React.CSSProperties
          }
        >
          {[0, 1, 2].map((i) => (
            <i
              key={i}
              style={
                {
                  "--radius": 0.5 + i * 0.6,
                  animationDelay: i * ms * 0.42 + "ms",
                } as React.CSSProperties
              }
            />
          ))}
          <b />
        </span>
      </button>
      <div className="wave-hint">
        {cn ? "点按任意位置" : "Tap anywhere above"}
      </div>
    </div>
  );
}
