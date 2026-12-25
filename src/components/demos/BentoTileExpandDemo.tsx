"use client";
import React, { useState } from "react";

const TILES = [
  { id: 0, k: "01", zh: "排版", en: "Type" },
  { id: 1, k: "02", zh: "动效", en: "Motion" },
  { id: 2, k: "03", zh: "留白", en: "Space" },
  { id: 3, k: "04", zh: "秩序", en: "Order" },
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
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));
  const [hero, setHero] = useState(1);
  void sceneId;

  return (
    <div
      className="rm-foldtile"
      data-craft="bento-tile-expand"
      data-wave=""
      data-still={reducedMotion}
      style={
        {
          "--foldtile-ms": ms + "ms",
          "--foldtile-g": Math.max(1.2, gap * 0.6) + "cqw",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-foldtile{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;align-items:center;justify-content:center;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-foldtile{background:#111112;color:#F4F4F5}
        .rm-foldtile *{box-sizing:border-box}
        .foldtile-wrap{display:flex;gap:var(--foldtile-g);width:76cqw;height:46cqw}
        .foldtile-tile{min-height:8cqw;appearance:none;border:0;border-radius:2.4cqw;color:#FFFFFF;padding:3cqw;display:flex;flex-direction:column;justify-content:space-between;text-align:left;cursor:pointer;box-shadow:0 1.4cqw 2.8cqw rgba(0,0,0,.14);transition:flex var(--foldtile-ms) var(--settle),opacity 200ms ease}
        .foldtile-tile span{font-size:2.6cqw;opacity:.75;font-weight:700}
        .foldtile-tile b{font-size:3.15cqw;font-weight:700;white-space:nowrap}
        .foldtile-tile.is-hero b{font-size:5.2cqw}
        @media(prefers-reduced-motion:reduce){.rm-foldtile *{transition:none!important}}
      .foldtile-wrap{width:84cqw;height:42cqw}.foldtile-wrap .foldtile-tile{min-width:0;position:relative;align-items:center;background:var(--paper);color:var(--sub);box-shadow:none;overflow:hidden;padding:3cqw 0;transition:flex-grow var(--foldtile-ms) var(--settle),color .2s,background-color .2s}.foldtile-wrap .foldtile-tile.is-hero{background:var(--ink);color:var(--paper)}:is([data-theme="dark"] [data-craft="bento-tile-expand"],[data-craft="bento-tile-expand"][data-dark="true"]) .foldtile-wrap .foldtile-tile.is-hero{background:#232328;color:#f4f4f5;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}.foldtile-tile b{transition:font-size var(--foldtile-ms) var(--settle);font-size:3.15cqw}.foldtile-tile i{width:3.6cqw;height:3.6cqw;background:var(--sub);opacity:.4;transition:transform var(--foldtile-ms) var(--spring),background .25s,border-radius .25s}.foldtile-tile.is-hero i{background:var(--signal);opacity:1;transform:scale(2.4) rotate(90deg)}.foldtile-tile:nth-child(2) i{border-radius:50%}.foldtile-tile:nth-child(3) i{clip-path:polygon(50% 0,100% 100%,0% 100%)}.foldtile-tile:nth-child(4) i{border-radius:50% 0}
`}</style>
      <div className="foldtile-wrap">
        {TILES.map((t) => {
          const on = hero === t.id;
          return (
            <button
              key={t.id}
              type="button"
              className={`foldtile-tile ${on ? "is-hero" : ""}`}
              aria-pressed={on}
              style={{ flex: on ? 2.9 : 1 }}
              onClick={() => setHero(t.id)}
            >
              <span>{t.k}</span>
              <i aria-hidden />
              <b>{cn ? t.zh : t.en}</b>
            </button>
          );
        })}
      </div>
    </div>
  );
}
