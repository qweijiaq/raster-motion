"use client";
import React, { useState } from "react";

const CITIES = ["ZURICH", "BASEL ", "GENEVE", "TOKYO "];

export function SplitFlapBoardDemo({
  lang = "zh",
  sceneId = "dark",
  duration = 380,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(
        90,
        Math.round((duration * 100) / Math.max(50, speed) / speedScale),
      );
  const [idx, setIdx] = useState(0);
  const [last, old] = useState(0);
  void sceneId;
  function next() {
    old(idx);
    setIdx((idx + 1) % CITIES.length);
  }
  const word = CITIES[idx];

  return (
    <div
      className="rm-sfb"
      data-craft="split-flap-board"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--sfb-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-sfb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-sfb{background:#111112;color:#F4F4F5}
        .rm-sfb *{box-sizing:border-box}
        .sfb-board{display:flex;gap:1.1cqw;background:#09090B;padding:2.6cqw 3cqw;border-radius:2.2cqw;box-shadow:0 2cqw 4.2cqw rgba(0,0,0,.22)}
        .sfb-tile{position:relative;width:9.8cqw;height:14cqw;background:#1E1E20;color:#FFFFFF;border-radius:1cqw;display:grid;place-items:center;font-size:6.6cqw;font-weight:660;transition:transform var(--sfb-ms) cubic-bezier(.34,1.3,.64,1);overflow:hidden}
        .sfb-tile::after{content:"";position:absolute;left:0;right:0;top:50%;height:1.5px;background:rgba(0,0,0,.65)}
        .sfb-tile.is-flip{transform:rotateX(75deg)}
        .sfb-btn{min-height:8cqw;appearance:none;border:0;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:650;padding:1cqw 2.8cqw;border-radius:2.35cqw;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-sfb *{transition:none!important}}
      .sfb-tile{perspective:30cqw;line-height:1}.sfb-tile span{position:absolute;inset:0;display:grid;place-items:center;background:#1e1e20;backface-visibility:hidden;clip-path:inset(50% 0 0);animation-duration:var(--sfb-ms);animation-delay:var(--delay);animation-fill-mode:both}.sfb-tile:after{z-index:2}.sfb-tile .sfb-old{opacity:0;animation-name:sfb-cover}.sfb-tile .sfb-out{opacity:0;clip-path:inset(0 0 50%);animation-name:sfb-out;animation-timing-function:ease-in}.sfb-tile .sfb-in{animation-name:sfb-in;animation-timing-function:ease-out}
@keyframes sfb-cover{0%,98%{opacity:1}100%{opacity:0}}
@keyframes sfb-out{0%{opacity:1;transform:none}48%{opacity:1;transform:rotateX(-90deg);background:#08080a}49%,100%{opacity:0;transform:rotateX(-90deg)}}
@keyframes sfb-in{0%,48%{transform:rotateX(90deg);background:#333339}88%{transform:rotateX(-6deg)}100%{transform:none}}
`}</style>
      <div
        className="sfb-board"
        aria-live="polite"
        aria-label={word.trim()}
        role="img"
      >
        {word.split("").map((ch, i) => (
          <div
            key={idx + "-" + i}
            className="sfb-tile"
            aria-hidden
            style={{ "--delay": i * ms * 0.066 + "ms" } as React.CSSProperties}
          >
            {ch}
            {ch !== CITIES[last][i] && (
              <>
                <span className="sfb-old">{CITIES[last][i]}</span>
                <span className="sfb-out">{CITIES[last][i]}</span>
                <span className="sfb-in">{ch}</span>
              </>
            )}
          </div>
        ))}
      </div>
      <button type="button" className="sfb-btn" onClick={next}>
        {cn ? "翻牌切换目的地" : "Flip destination"}
      </button>
    </div>
  );
}
