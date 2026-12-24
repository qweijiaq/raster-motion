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
  const ids = [
    [0, 1, 2, 3],
    [2, 3],
    [1, 2],
  ][n];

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
        data-study="filter-slide"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            {(cn ? ["全部", "旅行", "设计"] : ["All", "Travel", "Design"]).map(
              (s, i) => (
                <button
                  aria-pressed={n === i}
                  key={s}
                  onClick={() => N(i)}
                  className={n === i ? "rf-action" : ""}
                >
                  {s}
                </button>
              ),
            )}
          </div>
          <div style={{ position: "relative", height: "42cqw" }}>
            {(cn
              ? ["早餐", "字形", "车站的导视", "夜班车"]
              : ["Breakfast", "Glyphs", "Station signs", "Night bus"]
            ).map((s, i) => (
              <div
                className="rm-row"
                aria-hidden={!ids.includes(i)}
                key={s}
                style={{
                  position: "absolute",
                  height: "10cqw",
                  width: "100%",
                  transform:
                    "translateY(" + Math.max(0, ids.indexOf(i)) * 10 + "cqw)",
                  color: i === 2 ? accent : ink,
                  opacity: ids.includes(i) ? 1 : 0,
                  transition: "transform " + ease + ",opacity " + ease,
                }}
              >
                <b>{s}</b>0{i + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
