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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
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
  const pos = n + 48;
  const [reset, R] = useState(false);
  const posShown = Math.round(useAnimatedNumber(pos, ms, !reset));
  const shift = reset ? "clip-path " + curve : "none";
  const photo: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    pointerEvents: "none",
  };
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
        data-study="photo-curtain"
        data-folio="desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div
            {...slideProps(t("原图比例", "Original area"), pos, 0, 100, (v) => {
              R(false);
              N(v - 48);
            })}
            aria-valuetext={pos + "%"}
            onDoubleClick={() => {
              R(true);
              N(2);
            }}
            style={{
              height: "51cqw",
              position: "relative",
              overflow: "hidden",
              touchAction: "none",
              cursor: "ew-resize",
              userSelect: "none",
            }}
          >
            <img
              draggable={false}
              src="/plates/museum.jpg"
              alt={t("建筑立面", "Museum facade")}
              style={{
                ...photo,
                filter: "grayscale(1) contrast(1.65) brightness(.81)",
              }}
            />
            <img
              draggable={false}
              src="/plates/museum.jpg"
              alt=""
              style={{
                ...photo,
                clipPath: "inset(0 " + (100 - pos) + "% 0 0)",
                transition: shift,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                width: "2px",
                left: pos + "%",
                background: "#fff",
                transition: reset ? "left " + curve : "none",
                pointerEvents: "none",
              }}
            >
              <svg
                viewBox="0 0 40 40"
                style={{
                  position: "absolute",
                  width: "10cqw",
                  top: "50%",
                  transform: "translate(-50%,-50%)",
                  left: "0",
                }}
              >
                <circle cx="20" cy="20" r="19" fill="#fff" />
                <path
                  d="M16 15l-5 5 5 5m8-10 5 5-5 5"
                  stroke="#171717"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
          </div>
          <div style={{ ...row, marginTop: "3cqw", fontWeight: 550 }}>
            <span>{t("原图", "Original")}</span>
            <span>{posShown}%</span>
            <span>{t("黑白", "Mono")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
