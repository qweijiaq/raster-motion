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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 460) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.32,.72,0,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const goals = [20, 30, 60],
    value = 18 / goals[n];
  const pctShown = Math.round(useAnimatedNumber(value * 100, ms));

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
        data-study="daily-arc"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "68%", textAlign: "center" }}>
          <div style={{ position: "relative" }}>
            <svg viewBox="0 0 100 67" width="100%">
              <path
                d="M7 56A43 43 0 0 1 93 56"
                fill="none"
                stroke={ink}
                strokeOpacity=".13"
                strokeWidth="10"
              />
              <path
                d="M7 56A43 43 0 0 1 93 56"
                fill="none"
                stroke={accent}
                strokeWidth="10"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - value}
                style={{ transition: "stroke-dashoffset " + ease }}
              />
            </svg>
            <div
              style={{ position: "absolute", bottom: "6cqw", width: "100%" }}
            >
              <b
                style={{
                  fontSize: "12cqw",
                  letterSpacing: "-.07em",
                  lineHeight: 1,
                }}
              >
                18
              </b>{" "}
              {t("分钟", "min")}
              <div>{pctShown}%</div>
            </div>
          </div>
          <div className="rm-row">
            {goals.map((x, i) => (
              <button
                className={n === i ? "rf-action" : ""}
                aria-pressed={n === i}
                key={x}
                onClick={() => N(i)}
              >
                {x} {t("分钟", "min")}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
