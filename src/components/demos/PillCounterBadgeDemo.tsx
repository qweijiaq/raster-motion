"use client";
import React, { useState } from "react";
export function PillCounterBadgeDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  lift = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [n, set] = useState(3);
  return (
    <div
      data-craft="pill-counter-badge"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.inboxmark{display:flex;gap:2.4cqw;align-items:center;position:relative;padding:6cqw 9cqw;font-size:4cqw;font-weight:590;margin-bottom:3cqw}.inboxmark b{position:absolute;top:-4cqw;right:-4cqw;border-radius:10cqw;background:#c9301b;color:#fff;display:grid;place-items:center;font-size:3.8cqw;min-width:9cqw;padding:0 2cqw;height:9cqw;animation:inboxjump var(--tempo) var(--snap)}@keyframes inboxjump{0%{scale:.84}42%{translate:0 var(--up)}100%{scale:1;translate:0 0}}`}</style>

      <div className="plate inboxmark">
        <svg
          viewBox="0 0 32 32"
          width="7cqw"
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="2.4"
        >
          <path d="M3 15 9 6H23L29 15V26H3ZM3 15H11L13 19H19L21 15H29" />
        </svg>
        {cn ? "收件箱" : "Inbox"}
        {n > 0 && (
          <b
            key={n}
            style={{ "--up": -lift / 3 + "cqw" } as React.CSSProperties}
          >
            {n > 99 ? "99+" : n}
          </b>
        )}
      </div>
      <div className="wave-row">
        <button
          type="button"
          className="wave-key"
          disabled={!n}
          onClick={() => set(0)}
        >
          {cn ? "全部已读" : "Mark read"}
        </button>
        <button
          type="button"
          className="wave-key primary"
          onClick={() => set((v) => v + 1)}
        >
          {cn ? "新消息" : "Message"} +1
        </button>
      </div>
    </div>
  );
}
