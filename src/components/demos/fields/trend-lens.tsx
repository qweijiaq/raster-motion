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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 340) / speedScale;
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
  const pad = (i: number) => String(i).padStart(2, "0");
  const series = [34, 49, 31, 56, 64, 40, 78, 62, 70],
    x = (i: number) => 6 + i * 11,
    y = (i: number) => 53 - series[i] * 0.45;
  const [hover, H] = useState(-1),
    k = hover < 0 ? n : hover;
  const readShown = Math.round(useAnimatedNumber(series[k], ms));
  const dayShown = Math.round(useAnimatedNumber(k + 10, ms));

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
        data-study="trend-lens"
        data-folio="night graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "86%" }}>
          <div className="rm-row">
            <div>
              <b className="rf-title">{readShown}</b> {t("次阅读", "reads")}
            </div>
            <span>08 / {pad(dayShown)}</span>
          </div>
          <div onPointerLeave={() => H(-1)} style={{ position: "relative" }}>
            <svg
              viewBox="0 0 100 57"
              style={{ width: "100%", display: "block" }}
            >
              <polyline
                points={series.map((v, i) => x(i) + "," + y(i)).join(" ")}
                fill="none"
                stroke={ink}
                strokeOpacity=".6"
                strokeWidth=".8"
                strokeLinejoin="round"
              />
              <g
                style={{
                  transform: "translate(" + x(k) + "px," + y(k) + "px)",
                  transition: "transform " + ease,
                }}
              >
                <path
                  d="M0 0V57"
                  stroke={accent}
                  strokeWidth=".4"
                />
                <circle r="2.6" fill={accent} stroke={bg} strokeWidth="1" />
              </g>
            </svg>
            <div style={{ display: "flex", position: "absolute", inset: 0 }}>
              {series.map((v, i) => (
                <button
                  key={i}
                  aria-label={pad(i + 10) + " · " + v}
                  aria-pressed={i === n}
                  style={{ flex: 1 }}
                  onPointerEnter={() => H(i)}
                  onFocus={() => H(i)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                    e.preventDefault();
                    const next = Math.max(
                      0,
                      Math.min(
                        series.length - 1,
                        i + (e.key === "ArrowRight" ? 1 : -1),
                      ),
                    );
                    N(next);
                    (
                      e.currentTarget.parentElement?.children[
                        next
                      ] as HTMLElement
                    )?.focus({ preventScroll: true });
                  }}
                  onBlur={() => H(-1)}
                  onClick={() => {
                    N(i);
                    H(-1);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
