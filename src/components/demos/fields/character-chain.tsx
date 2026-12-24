"use client";
import React, { useEffect, useRef, useState } from "react";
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
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const [more, M] = useState(false);
  const words = cn ? ["阿青", "小雨", "林叔"] : ["Qing", "Yu", "Lin"];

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
        data-study="character-chain"
        data-folio="graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rm-row">
            {words.map((s, i) => (
              <button
                key={i}
                aria-pressed={n === i}
                onClick={() => {
                  N(i);
                  M(false);
                }}
                style={{
                  width: "22cqw",
                  height: "26cqw",
                  background: "transparent",
                  color: n === i ? accent : ink,
                  borderRadius: "50%",
                  textAlign: "center",
                  transition: "background-color " + ease + ", color " + ease,
                }}
              >
                <svg
                  aria-hidden
                  viewBox="0 0 64 64"
                  style={{
                    width: "19cqw",
                    margin: "auto auto 1cqw",
                    transform: n === i ? "translateY(-1.5cqw)" : "none",
                    transition: "transform " + ease,
                  }}
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="32"
                    fill={n === i ? "#ed633b" : "#d8d7ce"}
                    style={{ transition: "fill " + ease }}
                  />
                  <path d="M10 55Q32 29 54 55Q32 72 10 55" fill="#282829" />
                  {i === 1 && (
                    <ellipse cx="32" cy="31" rx="20" ry="20" fill="#252525" />
                  )}
                  <rect
                    x="17"
                    y="14"
                    width="30"
                    height="33"
                    rx="14"
                    fill="#f7ebce"
                  />
                  <path
                    fill="#222"
                    d={
                      [
                        "M15 31Q10 4 32 8Q56 7 48 33L42 22L36 25L26 19L16 31",
                        "M13 33Q10 9 34 9Q52 9 50 33Q34 26 32 16Q28 28 13 33",
                        "M15 32Q10 8 32 10Q48 9 49 28L40 17L19 23Z",
                      ][i]
                    }
                  />
                  <g fill="#222">
                    <circle cx="26" cy="31" r="1.65" />
                    <circle cx="39" cy="31" r="1.65" />
                  </g>
                  <path
                    d="M29 39Q32 42 36 39"
                    stroke="#222"
                    strokeWidth="1.4"
                    fill="none"
                  />
                  {i === 2 && (
                    <path
                      d="M18 30h12v4h-10zM34 30h12l-2 4H34zM30 31h4"
                      stroke="#222"
                      strokeWidth="2"
                      fill="none"
                    />
                  )}
                </svg>
                {s}
              </button>
            ))}
          </div>
          <div
            key={n}
            className="rm-reveal"
            style={{ height: "14cqw", paddingTop: "5cqw" }}
          >
            {
              (cn
                ? ["小雨的同桌", "阿青的同桌，林叔的侄女", "小雨的叔叔"]
                : [
                    "Yu’s classmate",
                    "Qing’s classmate and Lin’s niece",
                    "Yu’s uncle",
                  ])[n]
            }
          </div>
          <button
            className="rf-action"
            aria-expanded={more}
            onClick={() => M(!more)}
          >
            {more ? t("收起", "Hide") : t("查看完整关系", "Show relationships")}
          </button>
          <div style={{ height: "6cqw" }}>
            {more && (
              <span className="rm-reveal">
                {t("阿青 → 小雨 → 林叔", "Qing → Yu → Lin")}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
