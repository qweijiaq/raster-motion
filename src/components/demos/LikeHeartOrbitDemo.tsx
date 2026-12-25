"use client";
import React, { useState } from "react";
export function LikeHeartOrbitDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  overshoot = 22,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [liked, set] = useState(false);
  return (
    <div
      data-craft="like-heart-orbit"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.heartkey{position:relative;width:25cqw;height:25cqw;border-radius:50%;margin-block:4cqw}.heartkey[aria-pressed=true] svg{animation:heartstamp var(--tempo) var(--snap)}.heartkey i{position:absolute;left:49%;top:46%;width:.85cqw;height:2.8cqw;border-radius:1cqw;background:var(--accent);opacity:0;animation:heartray calc(1.4 * var(--tempo)) var(--settle) both}@keyframes heartray{0%{transform:translateY(-6cqw);opacity:0}25%{opacity:1}100%{transform:translateY(-19cqw) scaleY(.3);opacity:0}}@keyframes heartstamp{0%{scale:.74}52%{scale:var(--peak)}100%{scale:1}}`}</style>

      <button
        type="button"
        className="bare plate heartkey"
        aria-pressed={liked}
        aria-label={cn ? "喜欢" : "Like"}
        onClick={() => set((v) => !v)}
        style={{ "--peak": 1 + overshoot / 100 } as React.CSSProperties}
      >
        <svg viewBox="0 0 32 32" width="12cqw" aria-hidden>
          <path
            d="M16 28C5 21 2 16 2 11C2 3 11 0 16 8C21 0 30 3 30 11C30 16 27 21 16 28Z"
            fill={liked ? "#da321b" : "var(--ink)"}
          />
        </svg>
        {liked && (
          <span aria-hidden>
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i} style={{ rotate: i * 60 + "deg" }} />
            ))}
          </span>
        )}
      </button>
      <output className="engraved">
        {liked ? (cn ? "已喜欢" : "Liked") : cn ? "喜欢" : "Like"}　
        {liked ? 129 : 128}
      </output>
    </div>
  );
}
