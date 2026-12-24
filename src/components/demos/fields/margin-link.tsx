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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const rows = cn
    ? [
        ["雨水从屋檐落下。", "声音"],
        ["灯在窗上亮起来。", "光线"],
        ["街道又安静了。", "转折"],
      ]
    : [
        ["Rain falls from the roof.", "Sound"],
        ["The windows light up.", "Light"],
        ["Silence returns.", "Shift"],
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
        data-study="margin-link"
        data-folio="leaf"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          {rows.map(([s, label], i) => (
            <div key={i} className="rm-row" style={{ height: "16cqw" }}>
              <div
                className="rm-body"
                style={{
                  background: n === i ? "var(--soft)" : "transparent",
                  fontSize: "4.3cqw",
                  transition: "background " + ease,
                  userSelect: "text",
                }}
              >
                {s}
              </div>
              <button
                aria-pressed={n === i}
                onPointerEnter={() => N(i)}
                onFocus={() => N(i)}
                onClick={() => N(i)}
                style={{
                  color: n === i ? accent : ink,
                  transform: n === i ? "translateX(-3cqw)" : "none",
                  transition: "transform " + ease,
                }}
              >
                {label}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
