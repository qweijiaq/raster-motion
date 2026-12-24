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

  const ease = "var(--dur) var(--flow)";
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  const [pos, P] = useState(38),
    [ghost, G] = useState<number | null>(null);
  const clock = (s: number) => pad(Math.floor(s / 60)) + ":" + pad(s % 60);
  const shownPos = Math.round(useAnimatedNumber(ghost ?? pos, ms, ghost !== null));
  const slider = slideProps(t("试听位置", "Seek"), ghost ?? pos, 0, 184, G);
  function jump(p: number) {
    P(p);
    G(null);
    N(n + 1);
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
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={
            {
              width: "77%",
              padding: "4.5cqw",
              borderRadius: "3.5cqw",
              background: "#212221",
              color: "#fff",
              boxShadow: "0 2.6cqw 4cqw -1.8cqw #1118,0 .3cqw .6cqw #0002",
              "--ac": "#fff",
            } as React.CSSProperties
          }
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "3cqw",
              marginBottom: "3cqw",
            }}
          >
            <img
              alt=""
              draggable={false}
              src="/plates/hills.jpg"
              style={{
                width: "13cqw",
                height: "13cqw",
                borderRadius: "1.2cqw",
                objectFit: "cover",
              }}
            />
            <div style={{ flex: 1 }}>
              <b style={{ fontSize: "4cqw" }}>
                {t("山间电台", "Alpine Radio")}
              </b>
              <div style={{ fontSize: "2.8cqw", color: "#ccc" }}>
                Field Recordings
              </div>
            </div>
            <span style={{ color: "#ccc" }}>03:04</span>
          </div>
          <div
            {...slider}
            aria-valuetext={clock(ghost ?? pos)}
            onPointerUp={(e) => {
              if (ghost !== null) jump(ghost);
            }}
            onPointerCancel={() => G(null)}
            onKeyUp={() => {
              if (ghost !== null) jump(ghost);
            }}
            onBlur={() => G(null)}
            style={{
              height: "17cqw",
              display: "flex",
              gap: ".46cqw",
              alignItems: "center",
              touchAction: "none",
              cursor: "ew-resize",
              position: "relative",
            }}
          >
            {arr(60).map((i) => (
              <span
                key={i}
                style={{
                  flex: 1,
                  height:
                    8 +
                    Math.abs(Math.sin(i * 0.22) * Math.cos(i * 11.31)) * 85 +
                    "%",
                  background:
                    i / 60 < (ghost ?? pos) / 184 ? "#ff6944" : "#ddd",
                  opacity: i / 60 < (ghost ?? pos) / 184 ? 1 : 0.55,
                  borderRadius: "1cqw",
                  transition:
                    ghost === null
                      ? "background var(--dur),opacity var(--dur)"
                      : "none",
                }}
              />
            ))}
            <span
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                width: ".55cqw",
                background: "#fff",
                left: (100 * (ghost ?? pos)) / 184 + "%",
                transition: ghost === null ? "left " + ease : "none",
              }}
            />
          </div>
          <div className="rm-row" style={{ marginTop: "2cqw" }}>
            <strong style={{ fontSize: "4.6cqw" }}>
              {clock(shownPos)}
            </strong>
            {[17, 82, 143].map((v, i) => (
              <button key={i} className="rf-action" onClick={() => jump(v)}>
                {clock(v)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
