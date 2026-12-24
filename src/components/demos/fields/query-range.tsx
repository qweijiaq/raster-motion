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
  const [text, T] = useState(
    t("哪几篇提到了留白？", "Which articles discuss space?"),
  );
  const countShown = Math.round(useAnimatedNumber([248, 1, 13][n], ms));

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
        data-study="query-range"
        data-folio="quiet board sky"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar" style={{ fontSize: "4cqw" }}>
            {t("搜索资料", "Search notes")}
            <b>
              {countShown} {t("篇", "items")}
            </b>
          </div>
          <div
            style={{
              padding: "4cqw",
              background: bg,
              borderRadius: "2cqw",
            }}
          >
            <input
              aria-label={t("问题", "Question")}
              style={{
                width: "100%",
                marginBottom: "7cqw",
                fontSize: "3.6cqw",
              }}
              value={text}
              onChange={(e) => T(e.target.value)}
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                position: "relative",
                background: "var(--rm-panel)",
                borderRadius: "1cqw",
                height: "10cqw",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: "33.333%",
                  height: "100%",
                  transform: "translateX(" + n * 100 + "%)",
                  background: accent,
                  borderRadius: "1cqw",
                  transition: "transform " + ease,
                }}
              />
              {(cn
                ? ["全部", "本篇", "最近"]
                : ["All", "This one", "Recent"]
              ).map((s, i) => (
                <button
                  key={i}
                  onClick={() => N(i)}
                  aria-pressed={n === i}
                  style={{
                    position: "relative",
                    textAlign: "center",
                    color: n === i ? bg : ink,
                    transition: "color " + ease,
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
