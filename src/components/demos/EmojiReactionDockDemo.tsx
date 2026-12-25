"use client";
import React, { useState } from "react";

const ITEMS = [
  { id: "like", icon: "♥", c: "#E0311F" },
  { id: "spark", icon: "✦", c: "#D97706" },
  { id: "ok", icon: "✓", c: "#16A34A" },
  { id: "note", icon: "↗", c: "#2563EB" },
];

export function EmojiReactionDockDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 280,
  scale = 128,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  scale?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [counts, setCounts] = useState([12, 5, 8, 3]);
  const [active, setActive] = useState(0);
  void sceneId;

  function bump(i: number) {
    setActive(i);
    setCounts((prev) => prev.map((v, idx) => (idx === i ? v + 1 : v)));
  }

  return (
    <div
      className="rm-erd"
      data-craft="emoji-reaction-dock"
      data-wave=""
      data-still={reducedMotion}
      style={
        {
          "--erd-ms": ms + "ms",
          "--erd-sc": (scale / 100).toFixed(2),
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-erd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-erd{background:#111112;color:#F4F4F5}
        .rm-erd *{box-sizing:border-box}
        .erd-dock{display:flex;gap:1.8cqw;background:#FFFFFF;padding:2cqw 2.8cqw;border-radius:99px;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);border:1px solid rgba(0,0,0,.06)}
        [data-theme="dark"] .erd-dock{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .erd-btn{min-height:8cqw;appearance:none;border:0;background:rgba(128,128,128,.08);color:inherit;font:inherit;display:flex;align-items:center;gap:1.2cqw;padding:1.4cqw 2.6cqw;border-radius:2.35cqw;cursor:pointer;font-size:3.15cqw;font-weight:680;transition:transform var(--erd-ms) cubic-bezier(.34,1.5,.64,1),background-color 160ms ease}
        .erd-btn:hover{transform:scale(var(--erd-sc)) translateY(-.8cqw);background:rgba(128,128,128,.16)}
        .erd-btn.is-on{background:#18181B;color:#FFFFFF}
        [data-theme="dark"] .erd-btn.is-on{background:#F4F4F5;color:#18181B}
        .erd-lbl{font-size:2.7cqw;color:var(--sub);font-weight:600}
        @media(prefers-reduced-motion:reduce){.rm-erd *{transition:none!important}}
      .erd-btn{min-width:14.8cqw;min-height:10cqw;justify-content:center}.erd-btn span:first-child{font-size:3.9cqw}.erd-btn.is-on span:first-child{color:inherit!important}.erd-btn:hover{transform:scale(min(var(--erd-sc),1.1)) translateY(-.8cqw)}
`}</style>
      <div className="erd-dock">
        {ITEMS.map((it, i) => (
          <button
            key={it.id}
            type="button"
            className={`erd-btn ${active === i ? "is-on" : ""}`}
            aria-label={
              (cn
                ? ["喜欢", "精彩", "赞同", "分享"]
                : ["Like", "Spark", "Agree", "Share"])[i] +
              " " +
              counts[i]
            }
            onClick={() => bump(i)}
          >
            <span style={{ color: it.c }}>{it.icon}</span>
            <span className="wave-step" key={counts[i]}>
              {counts[i]}
            </span>
          </button>
        ))}
      </div>
      <div className="erd-lbl">{cn ? "点按回应" : "Tap to react"}</div>
    </div>
  );
}
