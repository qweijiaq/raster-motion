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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 160) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const [dragging, setDragging] = useState(false);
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
  function slideProps(
    label: string,
    value: number,
    min: number,
    max: number,
    set: (i: number) => void,
  ) {
    const move = (e: React.PointerEvent<HTMLElement>) => {
      const b = e.currentTarget.getBoundingClientRect();
      set(
        Math.round(
          min +
            Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) *
              (max - min),
        ),
      );
    };
    return {
      role: "slider",
      tabIndex: 0,
      "aria-label": label,
      "aria-valuenow": value,
      "aria-valuemin": min,
      "aria-valuemax": max,
      onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
        move(e);
      },
      onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
        if (
          e.currentTarget.hasPointerCapture(e.pointerId) ||
          (!e.isTrusted &&
            e.buttons === 1 &&
            e.currentTarget.closest("[inert]"))
        )
          move(e);
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        const dest: Record<string, number> = {
          ArrowLeft: value - 1,
          ArrowRight: value + 1,
          ArrowUp: value + 1,
          ArrowDown: value - 1,
          Home: min,
          End: max,
        };
        if (e.key in dest) {
          e.preventDefault();
          set(Math.max(min, Math.min(max, dest[e.key])));
        }
      },
    };
  }
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const val = 20 + n;
  const valShown = Math.round(useAnimatedNumber(val, ms, dragging));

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
        data-study="precision-dial"
        data-folio="board dials"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b className="rf-title">{valShown} pt</b>
            <span
              style={{
                fontSize: "6.72cqw",
                lineHeight: 1,
                display: "inline-block",
                transformOrigin: "right center",
                transform: "scale(" + val / 28 + ")",
                transition: dragging ? "none" : "transform var(--dur) var(--flow)",
              }}
            >
              Aa
            </span>
          </div>
          <div
            onLostPointerCapture={() => setDragging(false)}
            {...slideProps(t("字号", "Size"), val, 12, 48, (v) => N(v - 20))}
            style={{
              position: "relative",
              height: "20cqw",
              touchAction: "none",
              cursor: "ew-resize",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {arr(37).map((i) => (
              <div
                key={i}
                style={{
                  width: ".42cqw",
                  height: i % 6 ? "5cqw" : "11cqw",
                  background: ink,
                  opacity: i % 6 ? 0.42 : 1,
                }}
              />
            ))}
            <div
              style={{
                position: "absolute",
                left: ((val - 12) / 36) * 100 + "%",
                width: "1.2cqw",
                height: "18cqw",
                background: accent,
                transform: "translateX(-50%)",
                transition: dragging ? "none" : "left var(--dur) var(--flow)",
              }}
            />
          </div>
          <div className="rm-row">
            {[12, 30, 48].map((x) => (
              <button className="rf-action" key={x} onClick={() => N(x - 20)}>
                {x}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
