"use client";
import React, { useState } from "react";
export function NotificationBellRingDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  angle = 20,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [count, set] = useState(0);
  return (
    <div
      data-craft="notification-bell-ring"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.chime svg{transform-origin:50% 12%}.chime svg[data-active=true]{animation:bell-rock calc(var(--tempo)*2.2) ease-out}.chime svg[data-active=true] circle{transform-origin:40px 44px;animation:bell-rock calc(var(--tempo)*2) .07s ease-out reverse}@keyframes bell-rock{0%,100%{rotate:0deg}16%{rotate:var(--ring)}39%{rotate:calc(-.78*var(--ring))}61%{rotate:calc(.41*var(--ring))}81%{rotate:calc(-.2*var(--ring))}}`}</style>

      <button
        type="button"
        className="bare chime"
        aria-label={cn ? "新通知" : "New notification"}
        onClick={() => set((n) => n + 1)}
        style={{ "--ring": angle + "deg" } as React.CSSProperties}
      >
        <svg
          key={count}
          width="27cqw"
          viewBox="0 0 80 92"
          data-active={count > 0}
          aria-hidden
        >
          <path
            fill="var(--ink)"
            d="M35 14v-3a5 5 0 0 1 10 0v3q20 4 20 28v11l8 13q1 5-5 5H12q-6 0-5-5l8-13V42q0-24 20-28"
          />
          <circle fill="var(--accent)" cx="40" cy="79" r="7" />
        </svg>
      </button>
      <button
        type="button"
        className="wave-key"
        onClick={() => set((n) => n + 1)}
      >
        {cn ? "新通知" : "Notify"}　{count}
      </button>
    </div>
  );
}
