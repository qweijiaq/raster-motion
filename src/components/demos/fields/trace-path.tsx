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
  const pts = [
    [13, 34],
    [37, 21],
    [57, 40],
    [78, 18],
    [87, 45],
    [32, 50],
  ];
  const names = cn
    ? ["光线", "时间", "曝光", "镜头", "光圈", "色温"]
    : ["Light", "Time", "Exposure", "Lens", "Aperture", "Kelvin"];
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [2, 4],
    [0, 5],
    [3, 4],
  ];
  const docs = cn
    ? ["日照记录", "快门手册", "镜头笔记", "曝光指南", "白平衡", "镜头结构"]
    : [
        "Daylight",
        "Shutter",
        "Lens notes",
        "Exposure",
        "White balance",
        "Optics",
      ];
  const [path, set] = useState<number[]>([]),
    [edge, E] = useState(-1);
  function pick(i: number) {
    E(-1);
    N(n + 1);
    if (path.length !== 1 || path[0] === i) {
      set([i]);
      return;
    }
    const queue = [path],
      seen = new Set(path);
    while (queue.length) {
      const p = queue.shift()!,
        a = p[p.length - 1];
      if (a === i) {
        set(p);
        return;
      }
      for (const pair of edges)
        if (pair.includes(a)) {
          const b = pair.find((x) => x !== a)!;
          if (!seen.has(b)) {
            seen.add(b);
            queue.push([...p, b]);
          }
        }
    }
  }
  const route = path
    .slice(1)
    .map((b, k) =>
      edges.findIndex((e) => e.includes(b) && e.includes(path[k])),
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
        data-study="trace-path"
        data-folio="night graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={{ position: "absolute", inset: "5cqw 6cqw auto" }}
          className="rm-row rm-k"
        >
          <b>{t("摄影索引", "Photography")}</b>
          <span>
            {path.length === 1
              ? t("选择终点", "Pick destination")
              : t("主题关系", "Topic graph")}
          </span>
        </div>
        <svg
          viewBox="0 0 100 75"
          style={{ width: "100%", position: "absolute" }}
        >
          {edges.map(([a, b], j) => {
            const k = route.indexOf(j);
            const [x1, y1] = pts[k >= 0 ? path[k] : a],
              [x2, y2] = pts[k >= 0 ? path[k + 1] : b];
            return (
              <g key={j}>
                <line
                  {...{ x1, x2, y1, y2 }}
                  stroke="currentColor"
                  strokeOpacity=".32"
                  strokeWidth=".38"
                />
                {k >= 0 && (
                  <line
                    key={n}
                    {...{ x1, x2, y1, y2 }}
                    stroke={accent}
                    strokeWidth=".7"
                    pathLength="1"
                    strokeDasharray="1"
                    style={{
                      animation:
                        "rm-route " + ms + "ms " + k * ms * 0.68 + "ms both",
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>
        <style>
          {
            "@keyframes rm-route{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}"
          }
        </style>
        {pts.map(([x, y], i) => (
          <button
            key={i}
            onClick={() => pick(i)}
            aria-pressed={path.includes(i)}
            style={{
              position: "absolute",
              left: x + "%",
              top: y + "cqw",
              transform: "translate(-50%,-50%)",
              display: "grid",
              justifyItems: "center",
              gap: "1cqw",
              color: path.includes(i) ? accent : ink,
            }}
          >
            <span
              style={{
                width: (i === 2 ? 6 : 4) + "cqw",
                aspectRatio: 1,
                borderRadius: "50%",
                background: "currentColor",
                boxShadow: "0 0 0 1cqw " + bg,
                transition: "transform var(--dur) var(--flow)",
                transform: path.includes(i) ? "scale(1.26)" : "none",
              }}
            />
            <span style={{ background: bg, paddingInline: "1cqw" }}>
              {names[i]}
            </span>
          </button>
        ))}
        {route.map((j, k) => {
          const [a, b] = edges[j];
          return (
            <button
              key={j}
              aria-label={docs[j]}
              onFocus={() => E(j)}
              onPointerEnter={() => E(j)}
              onClick={() => E(j)}
              style={{
                position: "absolute",
                left: (pts[a][0] + pts[b][0]) / 2 + "%",
                top: (pts[a][1] + pts[b][1]) / 2 + "cqw",
                width: "6cqw",
                height: "6cqw",
                borderRadius: "50%",
                transform: "translate(-50%,-50%)",
                background: accent,
                color: bg,
                textAlign: "center",
                animation: "rm-dot " + ms + "ms " + k * ms * 0.68 + "ms both",
              }}
            >
              {k + 1}
            </button>
          );
        })}
        <style>
          {"@keyframes rm-dot{from{opacity:0;scale:.7}to{opacity:1;scale:1}}"}
        </style>
        <div
          style={{
            position: "absolute",
            fontSize: "2.9cqw",
            bottom: "5cqw",
            left: "6cqw",
          }}
          aria-live="polite"
          key={edge + "-" + n}
          className="rm-reveal"
        >
          {edge >= 0
            ? t("共同出处 · ", "Source · ") + docs[edge]
            : path.length
              ? path.map((i) => names[i]).join("  →  ")
              : t("选两个主题查看出处", "Connect two topics")}
        </div>
      </div>
    </div>
  );
}
