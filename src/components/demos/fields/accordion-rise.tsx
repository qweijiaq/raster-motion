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
  const rows = cn
    ? [
        ["用纸", "120 克米白书纸，适合铅笔批注。"],
        ["装订", "裸脊锁线，可完全摊平。"],
        ["尺寸", "148 × 210 毫米。"],
      ]
    : [
        ["Paper", "120 gsm uncoated stock."],
        ["Binding", "Thread sewn to open flat."],
        ["Size", "148 × 210 mm."],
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
        data-study="accordion-rise"
        data-folio="board dials"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          className="rf-page"
          style={{
            background: "var(--rm-panel)",
            borderRadius: "2cqw",
            padding: "4cqw",
          }}
        >
          {rows.map(([title, body], i) => (
            <div key={i}>
              <button
                className="rm-row"
                style={{
                  width: "100%",
                  height: "11cqw",
                  fontSize: "4cqw",
                  fontWeight: 600,
                }}
                aria-expanded={n === i + 1}
                onClick={() => N(n === i + 1 ? 0 : i + 1)}
              >
                {title}
                <span
                  style={{
                    transition: "transform " + ease,
                    transform: n === i + 1 ? "rotate(45deg)" : "none",
                  }}
                >
                  ＋
                </span>
              </button>
              <div
                aria-hidden={n !== i + 1}
                style={{
                  display: "grid",
                  gridTemplateRows: n === i + 1 ? "1fr" : "0fr",
                  transition: "grid-template-rows " + ease,
                }}
              >
                <div style={{ overflow: "hidden" }}>
                  <div
                    style={{
                      paddingBottom: "3cqw",
                      opacity: n === i + 1 ? 1 : 0,
                      translate: n === i + 1 ? "0 0" : "0 -1.5cqw",
                      transition: "opacity " + ease + ",translate " + ease,
                    }}
                  >
                    {body}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
