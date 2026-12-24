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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 680) / speedScale;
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
  const names = cn
    ? ["林舟", "阿南", "许宁", "江月", "周川"]
    : ["Lin", "Nan", "Xu", "Yue", "Zhou"];
  const points = [
    [8, 30],
    [24, 10],
    [48, 26],
    [66, 8],
    [92, 26],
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
        data-study="path-reverse"
        data-folio="night graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <button
            onClick={() => N(1 - n)}
            style={{ display: "block", width: "100%", position: "relative" }}
            aria-label={t("交换路径起终点", "Reverse route")}
            aria-pressed={!!n}
          >
            <div style={{ ...row, marginBottom: "3cqw" }}>
              <strong style={{ fontSize: "5.5cqw" }}>
                {names[n ? 4 : 0]} → {names[n ? 0 : 4]}
              </strong>
              <span style={control}>⇄ {t("反向", "Reverse")}</span>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 100 49"
              style={{ width: "100%", display: "block", overflow: "visible" }}
            >
              <polyline
                points={points.map((p) => p.join(",")).join(" ")}
                stroke={ink}
                strokeWidth=".65"
                opacity=".3"
                fill="none"
              />
              {points.slice(1).map(([x, y], i) => {
                const [a, b] = points[i];
                return (
                  <g
                    key={i}
                    transform={`translate(${(x + a) / 2} ${(y + b) / 2}) rotate(${(Math.atan2(y - b, x - a) * 180) / Math.PI})`}
                  >
                    <path
                      d="M-1.5 -1.8L1 0 -1.5 1.8"
                      stroke={ink}
                      strokeWidth=".85"
                      fill="none"
                      style={{
                        transform: n ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform " + ms * 0.4 + "ms ease-out",
                        transitionDelay: (n ? 3 - i : i) * ms * 0.15 + "ms",
                      }}
                    />
                  </g>
                );
              })}
              {points.map(([x, y], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="3.9" fill={ink} />
                  <text
                    x={x}
                    y={y + 10}
                    fontSize="4.3"
                    fontWeight="550"
                    textAnchor="middle"
                    fill={ink}
                  >
                    {names[i]}
                  </text>
                </g>
              ))}
              <circle
                r="4.7"
                fill={accent}
                style={{
                  offsetPath: 'path("M8 30 L24 10 L48 26 L66 8 L92 26")',
                  offsetDistance: n ? "100%" : "0%",
                  transition: "offset-distance " + curve,
                }}
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
