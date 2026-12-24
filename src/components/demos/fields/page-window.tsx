"use client";
import { PrintPlate } from "../PrintPlate";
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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  function printArt(i: number) {
    return <PrintPlate index={i + 3} mono={alt} />;
  }

  const ease = "var(--dur) var(--flow)";
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  const first = Math.max(0, Math.min(9, n - 1));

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
        data-study="page-window"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div
            style={{
              height: "39cqw",
              position: "relative",
              display: "flex",
              justifyContent: "center",
              overflow: "clip",
            }}
          >
            {arr(12).map((i) => {
              const delta = i - n;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    height: "32cqw",
                    width: "24cqw",
                    transform:
                      "translateX(" +
                      delta * 92 +
                      "%) scale(" +
                      (delta ? 0.75 : 1) +
                      ")",
                    opacity: Math.abs(delta) > 1 ? 0 : delta ? 0.46 : 1,
                    transition: "transform " + ease + ", opacity " + ease,
                  }}
                >
                  {printArt(i)}
                </div>
              );
            })}
          </div>
          <div className="rm-row">
            <button
              className="rf-square"
              aria-label={t("上一页", "Previous")}
              disabled={!n}
              onClick={() => N(n - 1)}
            >
              ‹
            </button>
            {first ? "…" : "　"}
            {arr(3).map((i) => (
              <button
                key={i}
                className="rf-square"
                aria-current={first + i === n ? "page" : undefined}
                style={{
                  background: first + i === n ? accent : "transparent",
                  color: first + i === n ? bg : ink,
                  fontSize: "4cqw",
                  transition: "background " + ease,
                }}
                onClick={() => N(first + i)}
              >
                {pad(first + i + 1)}
              </button>
            ))}
            {first < 9 ? "…" : "　"}
            <button
              className="rf-square"
              aria-label={t("下一页", "Next")}
              disabled={n === 11}
              onClick={() => N(n + 1)}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
