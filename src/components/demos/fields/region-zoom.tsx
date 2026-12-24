"use client";
import React, { useEffect, useRef, useState } from "react";
import { useAnimatedNumber } from "../AnimatedValue";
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
    "--flow": "cubic-bezier(.16,1,.3,1)",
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
  const [rect, setRect] = useState([0.13, 0.14, 0.46, 0.63]);
  const start = useRef<number[] | null>(null),
    last = useRef(rect);
  const [drawing, D] = useState(false);
  function point(e: React.PointerEvent<HTMLElement>) {
    const b = e.currentTarget.getBoundingClientRect();
    return [
      Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)),
      Math.max(0, Math.min(1, (e.clientY - b.top) / b.height)),
    ];
  }
  function draw(e: React.PointerEvent<HTMLElement>) {
    if (!start.current) return;
    const [x, y] = point(e),
      [a, b] = start.current,
      w = Math.abs(x - a),
      h = Math.abs(y - b);
    if (w > 0.055 && h > 0.065) setRect([Math.min(x, a), Math.min(y, b), w, h]);
  }
  const [x, y, w, h] = rect,
    k = n ? Math.min(1 / w, 1 / h, 5) : 1;
  const wShown = Math.round(useAnimatedNumber(w * 336, ms, drawing));
  const hShown = Math.round(useAnimatedNumber(h * 188, ms, drawing));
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
        data-study="region-zoom"
        data-folio="desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div
            style={{
              height: "47cqw",
              overflow: "hidden",
              background: "#eeeae2",
              position: "relative",
              cursor: n ? "zoom-out" : "crosshair",
              touchAction: "none",
              userSelect: "none",
            }}
            data-region=""
            role="group"
            aria-label={t("选区，方向键移动", "Selection, use arrows to move")}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                N(1 - n);
                return;
              }
              const d = e.key;
              if (d.startsWith("Arrow")) {
                e.preventDefault();
                setRect([
                  Math.max(
                    0,
                    Math.min(
                      1 - w,
                      x +
                        (d === "ArrowRight"
                          ? 0.03
                          : d === "ArrowLeft"
                            ? -0.03
                            : 0),
                    ),
                  ),
                  Math.max(
                    0,
                    Math.min(
                      1 - h,
                      y +
                        (d === "ArrowDown"
                          ? 0.04
                          : d === "ArrowUp"
                            ? -0.04
                            : 0),
                    ),
                  ),
                  w,
                  h,
                ]);
              }
            }}
            onPointerDown={(e) => {
              if (n) {
                N(0);
                return;
              }
              start.current = point(e);
              last.current = rect;
              D(true);
              if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 1) draw(e);
              else if (start.current) {
                start.current = null;
                D(false);
              }
            }}
            onPointerUp={(e) => {
              if (!start.current) return;
              const [a, b] = point(e);
              if (
                Math.abs(a - start.current[0]) < 0.055 ||
                Math.abs(b - start.current[1]) < 0.065
              )
                setRect(last.current);
              else draw(e);
              start.current = null;
              D(false);
            }}
            onLostPointerCapture={() => {
              if (start.current) {
                setRect(last.current);
                start.current = null;
                D(false);
              }
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                transformOrigin: "0 0",
                transform: `translate(${n ? 50 - (x + w / 2) * k * 100 : 0}%,${n ? 50 - (y + h / 2) * k * 100 : 0}%) scale(${k})`,
                transition: "transform " + curve,
              }}
            >
              <svg
                viewBox="0 0 336 188"
                style={{ display: "block", width: "100%" }}
              >
                <rect width="336" height="188" fill="#eeeae2" />
                <text
                  x="14"
                  y="43"
                  fontSize="35"
                  fontWeight="700"
                  letterSpacing="-2"
                  fill="#141414"
                >
                  Typografie
                </text>
                <text x="263" y="42" fontSize="14" fill="#141414">
                  № 06
                </text>
                {Array.from({ length: 18 }, (_, i) => (
                  <path
                    key={i}
                    d={`M${i * 18 - 60} 188 l92 -126 h11 l-92 126Z`}
                    fill={i === 8 || i === 9 ? "#ec4822" : "#171717"}
                  />
                ))}
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: x * 100 + "%",
                  top: y * 100 + "%",
                  width: w * 100 + "%",
                  height: h * 100 + "%",
                  boxShadow: "0 0 0 150cqw #0007",
                  opacity: n ? 0 : 1,
                  transition: drawing
                    ? "none"
                    : "left " +
                      curve +
                      ",top " +
                      curve +
                      ",width " +
                      curve +
                      ",height " +
                      curve +
                      ",opacity " +
                      curve,
                }}
              />
            </div>
          </div>
          <div style={{ ...row, marginTop: "2cqw" }}>
            <button style={control} onClick={() => N(1 - n)}>
              {n ? t("返回全图", "Fit page") : t("放大选区", "Zoom in")}
            </button>
            <span>
              {wShown} × {hShown}
            </span>
            <button
              disabled={!!n}
              style={{ minHeight: "8cqw" }}
              onClick={() =>
                setRect(
                  x < 0.4 ? [0.49, 0.26, 0.42, 0.6] : [0.13, 0.14, 0.46, 0.63],
                )
              }
            >
              {t("换一区", "Next area")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
