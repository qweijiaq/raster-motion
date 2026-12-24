"use client";
import React, { useState } from "react";

const TILES = [
  { id: 0, k: "01", zh: "排版", en: "Type", c: "#18181B" },
  { id: 1, k: "02", zh: "动效", en: "Motion", c: "#E0311F" },
  { id: 2, k: "03", zh: "留白", en: "Space", c: "#2563EB" },
  { id: 3, k: "04", zh: "秩序", en: "Order", c: "#16A34A" },
];

export function BentoTileExpandDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 420,
  gap = 2,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  gap?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [hero, setHero] = useState(1);
  void sceneId;

  return (
    <div className="rm-bte" style={{ "--bte-ms": ms + "ms", "--bte-g": Math.max(1.2, gap * 0.6) + "cqw" } as React.CSSProperties}>
      <style>{`
        .rm-bte{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;align-items:center;justify-content:center;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-bte{background:#111112;color:#F4F4F5}
        .rm-bte *{box-sizing:border-box}
        .bte-wrap{display:flex;gap:var(--bte-g);width:76cqw;height:46cqw}
        .bte-tile{appearance:none;border:0;border-radius:2.4cqw;color:#FFFFFF;padding:3cqw;display:flex;flex-direction:column;justify-content:space-between;text-align:left;cursor:pointer;box-shadow:0 1.4cqw 2.8cqw rgba(0,0,0,.14);transition:flex var(--bte-ms) cubic-bezier(.22,1,.36,1),opacity 200ms ease}
        .bte-tile span{font-size:1.85cqw;opacity:.75;font-weight:700}
        .bte-tile b{font-size:2.8cqw;font-weight:700;white-space:nowrap}
        .bte-tile.is-hero b{font-size:5.2cqw}
        @media(prefers-reduced-motion:reduce){.rm-bte *{transition:none!important}}
      `}</style>
      <div className="bte-wrap">
        {TILES.map((t) => {
          const on = hero === t.id;
          return (
            <button
              key={t.id}
              type="button"
              className={`bte-tile ${on ? "is-hero" : ""}`}
              style={{ flex: on ? 3.2 : 1, background: t.c, opacity: on ? 1 : 0.85 }}
              onClick={() => setHero(t.id)}
            >
              <span>{t.k}</span>
              <b>{cn ? t.zh : t.en}</b>
            </button>
          );
        })}
      </div>
    </div>
  );
}
