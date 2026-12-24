"use client";
import React, { useState } from "react";

export function SwissRedRailDemo({
  lang = "en",
  sceneId = "horizontal",
  duration = 480,
  thickness = 2,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  thickness?: number;
  speedScale?: number;
  reducedMotion?: boolean;
  compact?: boolean;
}) {
  const [selected, select] = useState(0);
  const [hover, preview] = useState<number | null>(null);
  const [focus, focusItem] = useState<number | null>(null);
  const current = hover ?? focus ?? selected;
  const labels =
    lang === "zh"
      ? ["光环", "声波", "折扇", "螺旋"]
      : ["Orbit", "Wave", "Fan", "Helix"];
  const dark = sceneId !== "horizontal";
  const ms = reducedMotion ? 0 : duration / speedScale;
  return (
    <div
      className="rm-sculpt"
      data-dark={dark}
      style={{
        background: dark ? "var(--bg-stage,#fff)" : "#191919",
        color: dark ? "var(--ink-primary,#171717)" : "#faf9f4",
      }}
    >
      <style>{`
 .rm-sculpt{container-type:inline-size;width:100%;aspect-ratio:4/3;display:grid;align-content:center;justify-items:center;gap:4%;overflow:hidden}
 .rm-sculpt svg{width:86cqw;height:50cqw;overflow:visible}
 .rm-sculpt nav{display:flex;justify-content:center;gap:2cqw}
 .rm-sculpt nav button{appearance:none;position:relative;cursor:pointer;padding:2cqw 3cqw;border:none;background:none;color:inherit;font:500 3.1cqw/1.4 "Helvetica Neue",sans-serif;transition:opacity .15s}
 .rm-sculpt button[data-lit=false]{opacity:.62}
 .rm-sculpt button::after{content:"";position:absolute;inset:auto 3cqw 0;height:1px;background:currentColor;transform:scaleX(0);transition:transform 220ms cubic-bezier(.22,1,.36,1)}
 .rm-sculpt button[aria-pressed=true]::after{transform:scaleX(1)}
 @media(prefers-reduced-motion:reduce){.rm-sculpt *,.rm-sculpt button::after{transition:none!important}}
 `}</style>
      <svg viewBox="-160 -96 320 192" aria-hidden>
        {Array.from({ length: 36 }, (_, i) => {
          const t = i / 35,
            a = t * Math.PI * 2;
          const [x, y, rotate, sx, sy] = [
            [
              110 * (t - 0.5),
              14 * Math.sin(a),
              t * 158 - 60,
              0.36 + 0.19 * Math.cos(a),
              0.88,
            ],
            [
              246 * (t - 0.5),
              Math.sin(a) * 35,
              Math.cos(a) * 18,
              0.06,
              0.32 + 0.22 * Math.pow(Math.cos(a), 2),
            ],
            [0, 33, -70 + t * 140, 0.16, 0.9],
            [222 * (t - 0.5), 26 * Math.sin(1.5 * a), t * 270, 0.41, 0.68],
          ][current];
          return (
            <ellipse
              key={i}
              cx={0}
              cy="0"
              rx="70"
              ry="86"
              fill="none"
              stroke="currentColor"
              strokeWidth={thickness * 0.65}
              vectorEffect="non-scaling-stroke"
              style={{
                opacity: (0.38 + 0.62 * Math.sin(t * Math.PI * 0.5 + 0.55)).toFixed(3),
                transform: `translate(${x}px,${y}px) rotate(${rotate}deg) translateY(${current === 2 ? -49 : 0}px) scale(${sx},${sy})`,
                transition: `transform ${ms * 0.92}ms cubic-bezier(.22,1,.36,1) ${ms * 0.22 * t}ms, opacity ${ms * 0.6}ms ease-out`,
              }}
            />
          );
        })}
      </svg>
      <nav
        aria-label={lang === "zh" ? "形状" : "Shape"}
        onPointerLeave={() => preview(null)}
        onBlur={() => focusItem(null)}
      >
        {labels.map((label, i) => (
          <button
            key={i}
            aria-pressed={i === selected}
            data-lit={i === current || i === selected}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") preview(i);
            }}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) focusItem(i);
            }}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault();
              const n = (i + (e.key === "ArrowRight" ? 1 : 3)) % 4;
              preview(null);
              select(n);
              e.currentTarget.parentElement
                ?.querySelectorAll("button")
                [n].focus();
            }}
            onClick={() => {
              select(i);
              focusItem(null);
              preview(null);
            }}
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
