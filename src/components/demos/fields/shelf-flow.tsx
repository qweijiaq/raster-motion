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
    return <PrintPlate index={i + 2} mono={alt} />;
  }

  const ease = "var(--dur) var(--flow)";
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const groups = [[0, 1, 2], [2], [0, 1]],
    shown = groups[n];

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
        data-study="shelf-flow"
        data-folio="stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "85%" }}>
          <div className="rf-bar">
            {(cn
              ? ["全部", "待读", "读完"]
              : ["All", "To read", "Finished"]
            ).map((s, i) => (
              <button
                className={n === i ? "rf-action" : ""}
                aria-pressed={n === i}
                key={i}
                onClick={() => N(i)}
              >
                {s}
              </button>
            ))}
          </div>
          <div style={{ height: "39cqw", position: "relative" }}>
            {arr(3).map((i) => (
              <div
                key={i}
                aria-hidden={!shown.includes(i)}
                style={{
                  position: "absolute",
                  width: "25cqw",
                  height: "33cqw",
                  boxShadow: "0 1cqw 2cqw #0002",
                  opacity: shown.includes(i) ? 1 : 0,
                  transform:
                    "translateX(" +
                    (shown.includes(i) ? shown.indexOf(i) : i) * 30 +
                    "cqw) scale(" +
                    (shown.includes(i) ? 1 : 0.92) +
                    ")",
                  transition: "opacity " + ms * 0.38 + "ms,transform " + ease,
                  transitionDelay: shown.includes(i)
                    ? (n === 0 && i !== 2
                        ? ms * (0.38 + i * 0.08)
                        : ms * 0.07) + "ms"
                    : "0ms",
                }}
              >
                {printArt(i + 1)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
