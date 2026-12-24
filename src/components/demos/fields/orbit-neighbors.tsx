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
  const ease = "var(--dur) var(--flow)";
  const labels = cn
    ? ["摄影", "镜头", "色彩", "印刷", "纸张", "版面", "海报"]
    : ["Photo", "Lens", "Color", "Print", "Paper", "Grid", "Poster"];
  const edges = [
    [0, 1],
    [0, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 0],
    [2, 6],
    [6, 3],
  ];
  const positions = labels.map((_, i) =>
    i === 6
      ? [50, 38]
      : [
          50 + 34 * Math.cos((i * Math.PI) / 3),
          38 + 29 * Math.sin((i * Math.PI) / 3),
        ],
  );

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
        data-study="orbit-neighbors"
        data-folio="night graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <svg viewBox="0 0 100 75" width="100%">
          {edges.map(([a, b], i) => (
            <line
              key={i}
              x1={positions[a][0]}
              x2={positions[b][0]}
              y1={positions[a][1]}
              y2={positions[b][1]}
              stroke={ink}
              strokeWidth=".5"
              opacity={!n || [a, b].includes(n - 1) ? 0.7 : 0.08}
              style={{ transition: "opacity " + ease }}
            />
          ))}
        </svg>
        {labels.map((s, i) => {
          const on = n === i + 1,
            near = edges.some(
              (pair) => pair.includes(i) && pair.includes(n - 1),
            );
          return (
            <button
              key={i}
              style={{
                position: "absolute",
                top: positions[i][1] + "cqw",
                left: positions[i][0] + "%",
                transform:
                  "translate(-50%,-50%) scale(" + (on ? 1.16 : 1) + ")",
                background: on ? accent : ink,
                opacity: !n || near || on ? 1 : 0.36,
                color: bg,
                width: "14cqw",
                height: "9cqw",
                textAlign: "center",
                borderRadius: "1cqw",
                transition: "opacity " + ease + ",transform " + ease,
              }}
              aria-pressed={on}
              onClick={() => N(on ? 0 : i + 1)}
            >
              {s}
            </button>
          );
        })}
      </div>
    </div>
  );
}
