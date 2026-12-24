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
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.36,.04,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const curve = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };
  const control: React.CSSProperties = {
    fontWeight: 550,
    minHeight: "8cqw",
    color: accent,
  };
  const [mask, M] = useState(15);
  const scatter = [
    [4, 5, -12],
    [25, 19, 8],
    [43, 1, -6],
    [62, 18, 13],
  ];
  const line = [
    [0, 10, 0],
    [22, 10, 0],
    [44, 10, 0],
    [66, 10, 0],
  ];
  const grid = [
    [23, 0, 0],
    [44, 0, 0],
    [23, 24, 0],
    [44, 24, 0],
  ];
  const [layout, L] = useState(scatter);
  const count = mask.toString(2).split("1").length - 1;
  function arrange(mode: number) {
    const target = [scatter, line, grid][mode];
    const fixed = layout.filter((_, i) => !(mask & (1 << i)));
    const available = target.filter(
      ([x, y]) =>
        !fixed.some(([a, b]) => Math.abs(x - a) < 18 && Math.abs(y - b) < 22),
    );
    const extra = [
      ...target,
      ...line,
      ...grid,
      [0, 0, 0],
      [66, 0, 0],
      [0, 24, 0],
      [66, 24, 0],
    ];
    const used = [...fixed];
    const next = layout.map((pos, i) => {
      if (!(mask & (1 << i))) return pos;
      const choice =
        (mode === 0 ? [scatter[i], ...extra] : [...available, ...extra]).find(
          ([x, y]) =>
            !used.some(
              ([a, b]) => Math.abs(x - a) < 18 && Math.abs(y - b) < 22,
            ),
        ) || pos;
      used.push(choice);
      return choice;
    });
    L(next);
    N(mode);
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
        data-study="canvas-sort"
        data-folio="stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={{ height: "47cqw", position: "relative" }}>
            {layout.map(([x, y, r], i) => (
              <button
                key={i}
                aria-pressed={!!(mask & (1 << i))}
                aria-label={t("作品", "Print ") + (i + 1)}
                onClick={() => M(mask ^ (1 << i))}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: "18cqw",
                  height: "22cqw",
                  background: [ink, accent, "#d8d7d1", ink][i],
                  color: i === 2 ? "#161616" : i === 1 ? "#fff" : bg,
                  opacity: mask & (1 << i) ? 1 : 0.32,
                  transform: `translate(${x}cqw,${y}cqw) rotate(${r}deg)`,
                  transition: "transform " + curve + ",opacity " + curve,
                  overflow: "hidden",
                }}
              >
                <svg
                  viewBox="0 0 90 110"
                  style={{ display: "block", width: "100%" }}
                >
                  <text
                    x="8"
                    y="16"
                    fontSize="11"
                    fontWeight="600"
                    fill="currentColor"
                  >
                    {["Basel", "Bern", "Zürich", "Genève"][i]}
                  </text>
                  {Array.from({ length: 12 }, (_, j) =>
                    i === 0 ? (
                      <circle
                        key={j}
                        cx="45"
                        cy="67"
                        r={j * 3}
                        stroke="currentColor"
                        strokeWidth="1.4"
                        fill="none"
                      />
                    ) : i === 1 ? (
                      <rect
                        key={j}
                        x={j * 8 - 4}
                        y={34 + Math.sin(j * 0.68) * 12}
                        width="4"
                        height="68"
                        fill="currentColor"
                        transform="rotate(24 45 68)"
                      />
                    ) : i === 2 ? (
                      <ellipse
                        key={j}
                        cx="45"
                        cy="67"
                        rx="13"
                        ry="36"
                        stroke="currentColor"
                        fill="none"
                        transform={"rotate(" + j * 15 + " 45 67)"}
                      />
                    ) : (
                      <path
                        key={j}
                        d={`M0 ${j * 6 + 40} L34 ${j * 6 + 22} L90 ${j * 6 + 42}`}
                        stroke={j === 7 ? accent : "currentColor"}
                        strokeWidth="3"
                        fill="none"
                      />
                    ),
                  )}
                </svg>
              </button>
            ))}
          </div>
          <div style={{ ...row, marginTop: "4cqw" }}>
            <b>
              {t("已选 ", "Selected ")}
              {count} / 4
            </b>
            {(cn ? ["散开", "成行", "网格"] : ["Scatter", "Row", "Grid"]).map(
              (s, i) => (
                <button
                  key={s}
                  disabled={!count}
                  onClick={() => arrange(i)}
                  style={{ ...control, color: n === i ? accent : ink }}
                >
                  {s}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
