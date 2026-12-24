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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const nodes = [
      [24, 25],
      [46, 45],
      [71, 23],
      [75, 51],
      [17, 53],
    ],
    words = cn
      ? ["设计", "城市", "交通", "地图", "空间"]
      : ["Design", "City", "Transit", "Maps", "Space"];
  const [x, y] = nodes[n - 1] ?? [50, 37];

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
        data-study="node-zoom"
        data-folio="night graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={{
            position: "absolute",
            inset: 0,
            transform:
              "translate(" +
              (50 - x) +
              "cqw," +
              (37 - y) +
              "cqw) scale(" +
              (n ? 1.55 : 1) +
              ")",
            transformOrigin: x + "cqw " + y + "cqw",
            transition: "transform " + ease,
          }}
        >
          <svg viewBox="0 0 100 75" width="100%">
            {[
              [0, 1],
              [0, 4],
              [1, 2],
              [1, 3],
              [2, 3],
              [1, 4],
            ].map(([a, b], i) => (
              <line
                key={i}
                x1={nodes[a][0]}
                x2={nodes[b][0]}
                y1={nodes[a][1]}
                y2={nodes[b][1]}
                stroke={ink}
                strokeOpacity=".5"
                strokeWidth=".4"
              />
            ))}
          </svg>
          {nodes.map(([a, b], i) => (
            <button
              key={i}
              style={{
                position: "absolute",
                left: a + "cqw",
                top: b + "cqw",
                transform: "translate(-50%,-50%)",
                borderRadius: "50%",
                width: i === 1 ? "17cqw" : "14cqw",
                aspectRatio: "1",
                textAlign: "center",
                background: n === i + 1 || (!n && i === 1) ? accent : ink,
                color: bg,
                fontSize: "3cqw",
              }}
              onClick={() => N(i + 1)}
              onFocus={(e) => {
                if (e.target.matches(":focus-visible")) N(i + 1);
              }}
            >
              {words[i]}
            </button>
          ))}
        </div>
        <button
          className="rf-action"
          style={{
            position: "absolute",
            bottom: "3cqw",
            right: "6cqw",
            paddingInline: "3cqw",
            background: bg,
          }}
          onClick={() => N(0)}
        >
          {t("重置", "Reset")} ↺
        </button>
      </div>
    </div>
  );
}
