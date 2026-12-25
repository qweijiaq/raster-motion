"use client";
import React, { useState } from "react";
export function AvatarPresenceRingDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  scale = 112,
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
  const [open, set] = useState(false);
  const names = ["Ana", "Bo", "Chen", "Drew"];
  return (
    <div
      data-craft="avatar-presence-ring"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.memberfan{width:80cqw;height:24cqw;display:grid;place-items:center;position:relative}.memberfan span{display:grid;place-items:center;position:absolute;top:1.5cqw;width:15cqw;height:15cqw;border-radius:50%;font-size:5cqw;font-weight:540;box-shadow:0 0 0 1cqw #f4f4f5;transition:transform var(--tempo) var(--snap)}[data-theme=dark] .memberfan span{box-shadow:0 0 0 1cqw #111112}.memberfan small{position:absolute;top:121%;font-size:2.8cqw;color:var(--ink);transition:opacity var(--tempo)}.memberfan small[aria-hidden=true]{opacity:0}`}</style>

      <button
        type="button"
        aria-expanded={open}
        aria-label={cn ? "成员列表" : "Members"}
        className="memberfan"
        onClick={() => set(!open)}
      >
        {names.map((n, i) => (
          <span
            key={n}
            style={{
              transform: `translateX(${(i - 1.5) * (open ? 19 : 11)}cqw) scale(${open ? scale / 100 : 1})`,
              background: ["#37373a", "#bfbeb9", "#d63d24", "#67676f"][i],
              color: i === 1 ? "#1d1d21" : "white",
              transitionDelay: (open ? i : 3 - i) * ms * 0.07 + "ms",
            }}
          >
            {n[0]}
            <small aria-hidden={!open}>{n}</small>
          </span>
        ))}
      </button>
      <div className="wave-hint">
        {open
          ? cn
            ? "收起"
            : "Collapse"
          : cn
            ? "查看 4 位成员"
            : "View 4 members"}
      </div>
    </div>
  );
}
