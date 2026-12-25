"use client";
import React, { useState } from "react";
export function DominoChainFallDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  stagger = 65,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [fall, set] = useState(false);
  const toggle = () => set((v) => !v);
  const count = 8;
  return (
    <div
      data-craft="domino-chain-fall"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.chainrow{display:block;position:relative;width:80cqw;height:31cqw;box-shadow:0 .65cqw var(--sub);margin-bottom:3cqw}.chainrow span{display:block;position:absolute;bottom:0;width:4cqw;height:18cqw;background:var(--ink);border-radius:.75cqw;transform-origin:bottom right;box-shadow:inset -.8cqw 0 #7774;transition:transform calc(.74*var(--tempo)) var(--settle)}.chainrow span:first-child{background:var(--accent)}.chainrow[aria-pressed=true] span{transition-timing-function:cubic-bezier(.32,.17,.66,1)}`}</style>

      <button
        type="button"
        className="chainrow"
        aria-label={cn ? "骨牌" : "Dominoes"}
        aria-pressed={fall}
        onClick={toggle}
      >
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            style={{
              left: i * 8 + "cqw",
              zIndex: count - i,
              transform: `rotate(${fall ? (i === count - 1 ? 90 : 60) : 0}deg)`,
              transitionDelay: (fall ? i : count - i - 1) * stagger + "ms",
            }}
          />
        ))}
      </button>
      <button type="button" className="wave-key primary" onClick={toggle}>
        {fall
          ? cn
            ? "依次扶起"
            : "Stand up"
          : cn
            ? "推第一块"
            : "Tip the first"}
      </button>
    </div>
  );
}
