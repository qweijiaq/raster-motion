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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 320) / speedScale;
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
    "--flow": "cubic-bezier(.2,.65,.24,1)",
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
  type Point = [number, number];
  const pts: Point[] = [
    [12, 15],
    [35, 9],
    [30, 37],
    [9, 46],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 2],
    [0, 3],
  ];
  const [ids, select] = useState<number[]>([0, 1, 2]);
  const [copy, save] = useState<{
    ids: number[];
    dx: number;
    dy: number;
  } | null>(null);
  const [preview, show] = useState<Point | null>(null);
  const [lasso, marquee] = useState<number[] | null>(null);
  const gesture = useRef<{ p: Point; move: boolean } | null>(null);
  function point(e: React.PointerEvent<SVGSVGElement>): Point {
    const b = e.currentTarget.getBoundingClientRect();
    return [
      ((e.clientX - b.left) * 100) / b.width,
      ((e.clientY - b.top) * 54) / b.height,
    ];
  }
  function down(e: React.PointerEvent<SVGSVGElement>) {
    const p = point(e);
    const move = ids.some(
      (i) => Math.hypot(pts[i][0] - p[0], pts[i][1] - p[1]) < 7,
    );
    gesture.current = { p, move };
    if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
  }
  function finish() {
    gesture.current = null;
    show(null);
    marquee(null);
  }
  function track(e: React.PointerEvent<SVGSVGElement>, end = false) {
    if (!gesture.current) return;
    if (!end && !e.buttons) {
      finish();
      return;
    }
    const {
        p: [a, b],
        move,
      } = gesture.current,
      [x, y] = point(e);
    if (move) {
      const delta: Point = [
        Math.max(0, Math.min(59, x - a)),
        Math.max(-3, Math.min(2, y - b)),
      ];
      show(delta);
      if (end && delta[0] > 9) {
        save({ ids, dx: delta[0], dy: delta[1] });
        N(n + 1);
      }
    } else {
      const left = Math.min(x, a),
        top = Math.min(y, b),
        w = Math.abs(a - x),
        h = Math.abs(b - y);
      marquee([left, top, w, h]);
      if (end)
        select(
          pts
            .map((_, i) => i)
            .filter(
              (i) =>
                pts[i][0] >= left &&
                pts[i][0] <= left + w &&
                pts[i][1] >= top &&
                pts[i][1] <= top + h,
            ),
        );
    }
    if (end) finish();
  }
  function graph(nodes: number[], duplicate: boolean) {
    return (
      <>
        {edges
          .filter(([a, b]) => nodes.includes(a) && nodes.includes(b))
          .map(([a, b]) => (
            <line
              key={a + "-" + b}
              x1={pts[a][0]}
              x2={pts[b][0]}
              y1={pts[a][1]}
              y2={pts[b][1]}
              stroke={ink}
              strokeWidth=".9"
              opacity={
                duplicate || (ids.includes(a) && ids.includes(b)) ? 1 : 0.38
              }
            />
          ))}
        {nodes.map((i) => (
          <g key={i} transform={"translate(" + pts[i].join(" ") + ")"}>
            <circle
              r="5.5"
              fill={duplicate ? accent : ids.includes(i) ? ink : "var(--soft)"}
              style={{ transition: "fill " + curve }}
            />
            <text
              textAnchor="middle"
              y="1.8"
              fontWeight="600"
              fontSize="5"
              fill={duplicate ? "#fff" : ids.includes(i) ? bg : ink}
            >
              {String.fromCharCode(65 + i)}
            </text>
          </g>
        ))}
      </>
    );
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
        data-study="clone-graph"
        data-folio="graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={row}>
            <b style={{ fontSize: "4.3cqw" }}>
              {t("选中 ", "Selected ")}
              {ids.length} / 4
            </b>
            <span aria-live="polite">
              {copy
                ? edges.filter(
                    ([a, b]) => copy.ids.includes(a) && copy.ids.includes(b),
                  ).length + t(" 条内部连线", " copied edges")
                : t("向右拖出副本", "Drag a copy right")}
            </span>
          </div>
          <svg
            data-region=""
            viewBox="0 0 100 54"
            style={{
              width: "100%",
              display: "block",
              touchAction: "none",
              cursor: "crosshair",
              userSelect: "none",
            }}
            onPointerDown={down}
            onPointerMove={(e) => track(e)}
            onPointerUp={(e) => track(e, true)}
            onLostPointerCapture={finish}
          >
            {graph([0, 1, 2, 3], false)}
            <g
              data-copy=""
              style={{
                opacity: preview || copy ? 1 : 0,
                transform: `translate(${preview?.[0] ?? copy?.dx ?? 0}px,${preview?.[1] ?? copy?.dy ?? 0}px)`,
                transition: preview
                  ? "none"
                  : "transform " + curve + ",opacity " + curve,
              }}
            >
              {graph(preview ? ids : (copy?.ids ?? []), true)}
            </g>
            {lasso && (
              <rect
                x={lasso[0]}
                y={lasso[1]}
                width={lasso[2]}
                height={lasso[3]}
                fill={accent}
                opacity=".18"
              />
            )}
          </svg>
          <div style={row}>
            {pts.map((_, i) => (
              <button
                key={i}
                aria-pressed={ids.includes(i)}
                onClick={() =>
                  select(
                    ids.includes(i) ? ids.filter((j) => j !== i) : [...ids, i],
                  )
                }
                style={{
                  fontWeight: 600,
                  width: "8cqw",
                  textAlign: "center",
                  height: "8cqw",
                  background: ids.includes(i) ? "var(--soft)" : "transparent",
                }}
              >
                {String.fromCharCode(65 + i)}
              </button>
            ))}
            <button
              style={control}
              disabled={!ids.length}
              onClick={() => {
                save({ ids, dx: 54, dy: 0 });
                N(n + 1);
              }}
            >
              {t("复制", "Copy")}
            </button>
            <button
              style={{ minHeight: "8cqw" }}
              onClick={() => {
                save(null);
                select([0, 1, 2]);
                N(0);
              }}
            >
              {t("复位", "Reset")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
