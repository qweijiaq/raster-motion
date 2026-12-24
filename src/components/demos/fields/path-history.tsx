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
  const [history, H] = useState<Point[]>([[47, 14]]);
  const [draft, D] = useState<Point | null>(null);
  const drag = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const [x, y] = draft || history[n];
  function record(p: Point) {
    window.clearTimeout(timer.current);
    D(null);
    if (history[n][0] === p[0] && history[n][1] === p[1]) return;
    H([...history.slice(0, n + 1), p]);
    N(n + 1);
  }
  function jump(i: number) {
    window.clearTimeout(timer.current);
    D(null);
    drag.current = false;
    N(i);
  }
  function clamp(x: number, y: number): Point {
    return [
      Math.round(Math.max(12, Math.min(88, x))),
      Math.round(Math.max(7, Math.min(46, y))),
    ];
  }
  function point(e: React.PointerEvent<SVGSVGElement>) {
    const b = e.currentTarget.getBoundingClientRect();
    return clamp(
      (100 * (e.clientX - b.left)) / b.width,
      (54 * (e.clientY - b.top)) / b.height,
    );
  }
  function undo() {
    if (draft) jump(n);
    else if (n > 0) jump(n - 1);
  }
  function redo() {
    if (!draft && n < history.length - 1) jump(n + 1);
  }
  const transition = draft ? "none" : "d " + curve;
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
        data-study="path-history"
        data-folio="night graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
                e.preventDefault();
                e.shiftKey ? redo() : undo();
              }
            }}
          >
            <div style={row}>
              <b style={{ fontSize: "4.5cqw" }}>{t("曲线", "Curve")}</b>
              <span>
                {x}　/　{y}
              </span>
            </div>
            <svg
              data-region=""
              tabIndex={0}
              role="group"
              aria-label={t(
                "方向键移动控制点",
                "Move control point with arrow keys",
              )}
              viewBox="0 0 100 54"
              style={{
                width: "100%",
                display: "block",
                touchAction: "none",
                cursor: draft ? "grabbing" : "grab",
              }}
              onPointerDown={(e) => {
                window.clearTimeout(timer.current);
                drag.current = true;
                if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
                D(point(e));
              }}
              onPointerMove={(e) => {
                if (!drag.current) return;
                if (!e.buttons) {
                  drag.current = false;
                  D(null);
                  return;
                }
                D(point(e));
              }}
              onPointerUp={(e) => {
                if (drag.current) {
                  drag.current = false;
                  record(point(e));
                }
              }}
              onLostPointerCapture={() => {
                if (drag.current) {
                  drag.current = false;
                  D(null);
                }
              }}
              onKeyDown={(e) => {
                if (!e.key.startsWith("Arrow")) return;
                e.preventDefault();
                const p = clamp(
                  x +
                    (e.key === "ArrowLeft"
                      ? -3
                      : e.key === "ArrowRight"
                        ? 3
                        : 0),
                  y +
                    (e.key === "ArrowUp" ? -3 : e.key === "ArrowDown" ? 3 : 0),
                );
                D(p);
                window.clearTimeout(timer.current);
                timer.current = window.setTimeout(() => record(p), 350);
              }}
            >
              {Array.from({ length: 19 }, (_, i) => {
                const left = 49 - i * 1.9,
                  right = 9 + i * 2,
                  mid = y + (i - 9) * 1.1;
                return (
                  <path
                    key={i}
                    d={`M1 ${left} C 22 ${left} ${x - 17} ${mid} ${x} ${mid} S 81 ${right} 99 ${right}`}
                    stroke={i === 9 ? accent : ink}
                    strokeWidth={i === 9 ? 1.5 : 0.55}
                    fill="none"
                    style={{ transition }}
                  />
                );
              })}
              <circle
                cx={x}
                cy={y}
                r="4.2"
                fill={accent}
                stroke={bg}
                strokeWidth="1.4"
                style={{
                  transition: draft ? "none" : "cx " + curve + ", cy " + curve,
                }}
              />
            </svg>
            <div style={row}>
              <button
                disabled={!n && !draft}
                style={{ ...control, padding: "0 2cqw" }}
                onClick={undo}
              >
                ↶ {t("撤销", "Undo")}
              </button>
              <span>
                {n + 1} / {history.length}
              </span>
              <button
                disabled={!!draft || n >= history.length - 1}
                style={{ ...control, padding: "0 2cqw" }}
                onClick={redo}
              >
                {t("重做", "Redo")} ↷
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
