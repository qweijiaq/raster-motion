"use client";
import React, { useEffect, useRef, useState } from "react";
import { useAnimatedNumber } from "../AnimatedValue";
export type Props = {
  lang?: "en" | "zh";
  sceneId?: string;
  params?: Record<string, number>;
  speedScale?: number;
  reducedMotion?: boolean;
};
export default function Field({
  lang = "zh",
  sceneId = "print",
  params = {},
  speedScale = 1,
  reducedMotion = false,
}: Props) {
  const cn = lang === "zh",
    alt = sceneId === "mono";
  const [os, setOs] = useState(false);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setOs(m.matches);
    read();
    m.addEventListener("change", read);
    return () => m.removeEventListener("change", read);
  }, []);
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.16,1,.3,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  const pageShown = Math.round(useAnimatedNumber(12 + n * 9, ms));
  const [over, H] = useState(-1),
    quotes = cn
      ? [
          "火车经过湖边，玻璃上映着我自己的脸。",
          "远处的树影一棵接一棵落在座椅上。",
          "下车时，我听到有人轻声叫我的名字。",
        ]
      : [
          "The train passed a lake. My face filled the glass.",
          "Shadows of trees fell across the seats.",
          "At the station someone called my name.",
        ];

  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "4/3",
        containerType: "inline-size",
      }}
    >
      <div
        ref={box}
        className="rm-field"
        data-study="margin-map"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page rm-row">
          <div style={{ width: "75%", position: "relative" }}>
            <div className="rf-title">{String(pageShown).padStart(2, "0")}</div>
            <div
              key={n}
              className="rm-body rm-reveal"
              style={{ height: "26cqw" }}
            >
              {quotes[n]}
            </div>
            {over >= 0 && over !== n && (
              <div
                key={over}
                className="rm-reveal"
                style={{
                  position: "absolute",
                  right: 0,
                  bottom: 0,
                  background: bg,
                  boxShadow: "0 1cqw 4cqw #0004",
                  width: "90%",
                  padding: "3cqw",
                  color: accent,
                }}
              >
                {quotes[over]}
              </div>
            )}
          </div>
          <div onPointerLeave={() => H(-1)}>
            {arr(3).map((i) => (
              <button
                key={i}
                aria-current={n === i}
                onFocus={() => H(i)}
                onBlur={() => H(-1)}
                onPointerEnter={() => H(i)}
                onClick={() => {
                  N(i);
                  H(-1);
                }}
                style={{
                  display: "block",
                  height: "14cqw",
                  width: "11cqw",
                  textAlign: "center",
                  color: i === n ? accent : ink,
                  fontWeight: n === i ? 700 : 400,
                }}
              >
                {pad(i * 9 + 12)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
