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
    return <PrintPlate index={i + 10} mono={alt} />;
  }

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
        data-study="bookmark-ribbon"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={{
            width: "42cqw",
            height: "55cqw",
            position: "relative",
            boxShadow: "1cqw 2cqw 4cqw #0003",
            transform: "rotate(-5deg)",
            background: "#f8f4eb",
            color: "#171717",
          }}
        >
          <div style={{ height: "40cqw" }}>{printArt(3)}</div>
          <div style={{ fontSize: "4cqw", padding: "3cqw", fontWeight: 650 }}>
            {t("阿尔卑斯", "Alpine")}
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg,#0004,transparent 6%,#0001 8%,transparent 11%)",
            }}
          />
          <button
            aria-label={t("收藏", "Bookmark")}
            aria-pressed={!!n}
            onClick={() => N(1 - n)}
            style={{
              position: "absolute",
              top: "-1cqw",
              right: "4cqw",
              width: "10cqw",
              height: "24cqw",
            }}
          >
            <svg
              viewBox="0 0 40 100"
              width="100%"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                transformOrigin: "top",
                transform: "scaleY(" + (n ? 1 : 0.55) + ")",
                transition: "transform var(--dur) var(--flow)",
              }}
            >
              <path fill={n ? accent : "#fff"} d="M0 0H40V100L20 79 0 100Z" />
            </svg>
            <span
              style={{
                position: "absolute",
                inset: "1cqw 0 auto",
                color: n ? bg : "#191919",
                textAlign: "center",
                fontSize: "5cqw",
              }}
            >
              {n ? "✓" : "+"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
