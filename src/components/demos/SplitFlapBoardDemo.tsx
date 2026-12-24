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
  const ms = reducedMotion ? 0 : Math.max(90, Math.round((duration * 100) / Math.max(50, speed) / speedScale));
  const [idx, setIdx] = useState(0);
  const [flip, setFlip] = useState(false);
  void sceneId;

  function next() {
    setFlip(true);
    window.setTimeout(() => {
      setIdx((i) => (i + 1) % CITIES.length);
      setFlip(false);
    }, Math.max(100, Math.round(ms * 0.45)));
  }

  const word = CITIES[idx];

  return (
    <div className="rm-sfb" style={{ "--sfb-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-sfb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-sfb{background:#111112;color:#F4F4F5}
        .rm-sfb *{box-sizing:border-box}
        .sfb-board{display:flex;gap:1.1cqw;background:#09090B;padding:2.6cqw 3cqw;border-radius:2.2cqw;box-shadow:0 2cqw 4.2cqw rgba(0,0,0,.22)}
        .sfb-tile{position:relative;width:9.8cqw;height:14cqw;background:#1E1E20;color:#FFFFFF;border-radius:1cqw;display:grid;place-items:center;font-size:6.6cqw;font-weight:750;transition:transform var(--sfb-ms) cubic-bezier(.34,1.3,.64,1);overflow:hidden}
        .sfb-tile::after{content:"";position:absolute;left:0;right:0;top:50%;height:1.5px;background:rgba(0,0,0,.65)}
        .sfb-tile.is-flip{transform:rotateX(75deg)}
        .sfb-btn{appearance:none;border:0;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:650;padding:1cqw 2.8cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-sfb *{transition:none!important}}
      `}</style>
      <div className="sfb-board">
        {word.split("").map((ch, i) => (
          <div key={i} className={`sfb-tile ${flip ? "is-flip" : ""}`} style={{ transitionDelay: `${i * 30}ms` }}>
            {ch}
          </div>
        ))}
      </div>
      <button type="button" className="sfb-btn" onClick={next}>
        {cn ? "翻牌切换目的地" : "Flip destination"}
      </button>
    </div>
  );
}
