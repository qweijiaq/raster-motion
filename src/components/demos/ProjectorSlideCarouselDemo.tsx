"use client";
import { useAfter } from "./wave-input";
import React, { useState } from "react";

const SLIDES = [
  { no: "01", zh: "格栅秩序", en: "Grid Order", c: "#E0311F" },
  { no: "02", zh: "光学层次", en: "Optic Layer", c: "#18181B" },
  { no: "03", zh: "静默留白", en: "Quiet Margin", c: "#2563EB" },
];

export function ProjectorSlideCarouselDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 460,
  blur = 8,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  blur?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(110, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(0);
  const [switching, setSwitching] = useState(false);
  void sceneId;

  const after = useAfter();
  function next() {
    if (switching) return;
    setSwitching(true);
    after(() => {
      setIdx((i) => (i + 1) % SLIDES.length);
      setSwitching(false);
    }, ms * 0.45);
  }

  const s = SLIDES[idx];
  return (
    <div
      className="rm-psc2"
      data-craft="projector-slide-carousel"
      data-wave=""
      data-still={reducedMotion}
      style={
        {
          "--psc2-ms": ms + "ms",
          "--psc2-b": blur + "px",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-psc2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-psc2{background:#111112;color:#F4F4F5}
        .rm-psc2 *{box-sizing:border-box}
        .psc2-mount{width:58cqw;height:40cqw;background:#FFFFFF;border-radius:2.2cqw;padding:3.8cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.13);display:flex;flex-direction:column;border:1px solid rgba(0,0,0,.07)}
        :is([data-theme="dark"] [data-craft="projector-slide-carousel"],[data-craft="projector-slide-carousel"][data-dark="true"]) .psc2-mount{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.12);box-shadow:0 18px 36px -18px rgba(0,0,0,.72)}
        .psc2-window{flex:1;border-radius:1.2cqw;display:flex;align-items:center;justify-content:space-between;padding:0 4cqw;color:#FFFFFF;transition:transform var(--psc2-ms) var(--settle),opacity 180ms ease,filter var(--psc2-ms) ease}
        .psc2-window.is-out{transform:translateY(-8cqw);opacity:.15;filter:blur(var(--psc2-b))}
        .psc2-btn{min-height:8cqw;appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:640;padding:1cqw 2.8cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .psc2-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-psc2 *{transition:none!important}}
      .psc2-window.is-out{transition-duration:calc(var(--psc2-ms) * .43);transform:translateY(-5%) scale(.98);opacity:0}.psc2-mount{overflow:hidden}
`}</style>
      <div className="psc2-mount" aria-live="polite">
        <div
          className={`psc2-window ${switching ? "is-out" : ""}`}
          style={{ background: s.c }}
        >
          <div>
            <div
              style={{
                fontSize: "2.64cqw",
                opacity: 0.72,
                letterSpacing: ".1em",
              }}
            >
              SLIDE {s.no}
            </div>
            <div
              style={{
                fontSize: "4.6cqw",
                fontWeight: 700,
                letterSpacing: "-.03em",
              }}
            >
              {cn ? s.zh : s.en}
            </div>
          </div>
          <div
            style={{
              width: "8cqw",
              height: "8cqw",
              borderRadius: "50%",
              border: ".5cqw solid rgba(255,255,255,0.65)",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "2.57cqw",
            color: "#8E8E93",
            paddingTop: "1.6cqw",
          }}
        >
          <span>REVERSAL FILM</span>
          <span>{s.no} / 03</span>
        </div>
      </div>
      <button type="button" className="psc2-btn" onClick={next}>
        {cn ? "切换幻灯片" : "Next slide"}
      </button>
    </div>
  );
}
