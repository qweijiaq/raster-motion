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
  const texts = cn
    ? ["海拔越高，气压越低。", "山口常有横风。"]
    : ["Pressure drops with altitude.", "Crosswinds sweep the pass."];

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
        data-study="draft-links"
        data-folio="leaf files"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          {texts.map((s, i) => (
            <button
              key={i}
              className="rm-body"
              aria-pressed={n === i + 1}
              style={{
                display: "block",
                height: "12cqw",
                opacity: !n || n === i + 1 ? 1 : 0.5,
                transition: "opacity " + ease,
              }}
              onClick={() => N(n === i + 1 ? 0 : i + 1)}
            >
              {s}
            </button>
          ))}
          <div className="rm-row" style={{ marginTop: "5cqw" }}>
            {(cn ? ["气压记录", "风向日志"] : ["Pressure", "Wind"]).map(
              (s, i) => (
                <div
                  key={s}
                  style={{
                    width: "48%",
                    background: n === i + 1 ? accent : "var(--soft)",
                    padding: "4cqw",
                    color: n === i + 1 ? bg : ink,
                    transition:
                      "background-color " +
                      ease +
                      ", color " +
                      ease +
                      ", transform " +
                      ease,
                    transform: n === i + 1 ? "translateY(-2cqw)" : "none",
                  }}
                >
                  {s}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
