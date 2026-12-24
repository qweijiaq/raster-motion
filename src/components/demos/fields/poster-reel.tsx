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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  function printArt(i: number) {
    return <PrintPlate index={i + 1} mono={alt} />;
  }

  const ease = "var(--dur) var(--flow)";
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");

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
        data-study="poster-reel"
        data-folio="stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={{
            width: "100%",
            display: "grid",
            justifyItems: "center",
            overflow: "clip",
          }}
        >
          <div
            style={{
              height: "48cqw",
              width: "36cqw",
              position: "relative",
              perspective: "120cqw",
            }}
          >
            {arr(4).map((i) => {
              const k = i - n;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    inset: 0,
                    transform:
                      "translateX(" +
                      k * 108 +
                      "%) rotateY(" +
                      k * -22 +
                      "deg) scale(" +
                      (k ? 0.81 : 1) +
                      ")",
                    opacity: k ? 0.62 : 1,
                    transition: "transform " + ease + ", opacity " + ease,
                    boxShadow: "0 2cqw 4cqw #0004",
                  }}
                >
                  {printArt(i)}
                </div>
              );
            })}
          </div>
          <div className="rm-row" style={{ width: "58%", marginTop: "4cqw" }}>
            <button
              aria-label={t("上一页", "Previous")}
              className="rf-square"
              disabled={!n}
              onClick={() => N(n - 1)}
            >
              ←
            </button>
            {pad(n + 1)} / 04
            <button
              aria-label={t("下一页", "Next")}
              className="rf-square"
              disabled={n === 3}
              onClick={() => N(n + 1)}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
