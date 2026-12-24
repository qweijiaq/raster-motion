"use client";
import React, { useEffect, useRef, useState } from "react";
import { AnimatedNumber, useAnimatedNumber } from "../AnimatedValue";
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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 480) / speedScale;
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
    "--flow": "cubic-bezier(.22,1,.36,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const stats = [
    [12, 24, 30, 13, 45, 56, 23],
    [40, 14, 28, 35, 20, 15, 36],
    [30, 18, 58, 19, 23, 42, 51],
  ][n];
  const totalShown = Math.round(
    useAnimatedNumber(
      stats.reduce((a, b) => a + b),
      ms,
    ),
  );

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
        data-study="week-bars"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rm-row">
            <b className="rf-title">
              {totalShown} <span className="rm-k">min</span>
            </b>
            {[0, 1, 2].map((i) => (
              <button
                className={n === i ? "rf-action" : ""}
                key={i}
                onClick={() => N(i)}
                aria-pressed={i === n}
              >
                W{20 + i}
              </button>
            ))}
          </div>
          <div
            className="rm-row"
            style={{ height: "36cqw", alignItems: "end", marginTop: "4cqw" }}
          >
            {stats.map((v, i) => (
              <div
                key={i}
                style={{
                  width: "12%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "end",
                  textAlign: "center",
                }}
              >
                <AnimatedNumber value={v} duration={ms} />
                <div
                  style={{
                    height: v * 1.18 + "%",
                    transition: "height " + ease + ",background-color " + ease,
                    transitionDelay: ms * i * 0.028 + "ms",
                    background:
                      i === stats.indexOf(Math.max(...stats)) ? accent : ink,
                    borderRadius: "1cqw 1cqw 0 0",
                  }}
                />
                {t("一二三四五六日", "MTWTFSS")[i]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
