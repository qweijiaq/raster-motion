"use client";
import { PrintPlate } from "../PrintPlate";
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
  function printArt(i: number) {
    return <PrintPlate index={i + 3} mono={alt} />;
  }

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
  const [width, W] = useState(31),
    rail = useRef<HTMLDivElement>(null);
  const props = slideProps(t("栏宽", "Rail width"), width, 21, 48, W);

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
        data-study="resizable-rail"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          ref={rail}
          style={{
            width: "88%",
            height: "53cqw",
            display: "flex",
            position: "relative",
            background: "var(--rm-panel)",
            borderRadius: "2cqw",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: n ? 0 : width + "%",
              background: ink,
              color: bg,
              transition: dragging ? "none" : "width var(--dur) var(--flow)",
              whiteSpace: "nowrap",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: "4cqw", lineHeight: 3 }}>
              {t("目录", "Index")}
              <br />
              01
              <br />
              02
              <br />
              03
            </div>
          </div>
          <div style={{ flex: 1, padding: "4cqw" }}>
            <button
              onClick={() => N(1 - n)}
              aria-expanded={!n}
              className="rf-action"
            >
              {n ? t("展开目录", "Show rail") : t("收起", "Hide")}
            </button>
            <div style={{ height: "33cqw", overflow: "hidden" }}>
              {printArt(1)}
            </div>
          </div>
          {!n && (
            <div
              {...props}
              onPointerMove={(e) => {
                if (
                  e.currentTarget.hasPointerCapture(e.pointerId) ||
                  (!e.isTrusted &&
                    e.buttons === 1 &&
                    e.currentTarget.closest("[inert]"))
                ) {
                  const b = rail.current!.getBoundingClientRect();
                  W(
                    Math.max(
                      21,
                      Math.min(
                        48,
                        Math.round(((e.clientX - b.left) * 100) / b.width),
                      ),
                    ),
                  );
                }
              }}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setDragging(true);
              }}
              onLostPointerCapture={() => setDragging(false)}
              style={{
                position: "absolute",
                height: "100%",
                width: "5cqw",
                left: width + "%",
                transform: "translateX(-50%)",
                cursor: "col-resize",
                touchAction: "none",
                display: "grid",
                placeItems: "center",
              }}
            >
              <span
                style={{
                  background: accent,
                  width: "1.4cqw",
                  height: "11cqw",
                  borderRadius: "1cqw",
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
