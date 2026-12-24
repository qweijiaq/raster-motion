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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 340) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const focus = (i = 0) =>
    requestAnimationFrame(() => {
      if (!box.current?.closest("[inert]"))
        box.current
          ?.querySelectorAll("button")
          [i]?.focus({ preventScroll: true });
    });
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.32,.72,0,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  const [chosen, C] = useState(2);
  const dayShown = Math.round(useAnimatedNumber(chosen + 11, ms));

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
        data-study="date-preview"
        data-folio="board dials wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b className="rf-title">08 / {pad(dayShown)}</b>
            <span>2026</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              position: "relative",
            }}
          >
            {arr(7).map((i) => (
              <button
                key={i}
                onClick={() => N(i + 1)}
                aria-pressed={n ? i === n - 1 : i === chosen}
                style={{
                  height: "19cqw",
                  width: "10cqw",
                  borderRadius: "1.5cqw",
                  background: (n ? i === n - 1 : i === chosen)
                    ? accent
                    : i === chosen
                      ? "var(--soft)"
                      : "transparent",
                  color: (n ? i === n - 1 : i === chosen) ? bg : ink,
                  textAlign: "center",
                  transition:
                    "background-color " +
                    ease +
                    ", color " +
                    ease +
                    ", transform " +
                    ease,
                  transform: n === i + 1 ? "translateY(-1cqw)" : "none",
                }}
              >
                {t("二三四五六日一", "TWTFSSM")[i]}
                <br />
                <b>{11 + i}</b>
              </button>
            ))}
          </div>
          <div className="rm-row" style={{ marginTop: "5cqw" }}>
            <button
              disabled={!n}
              onClick={() => {
                N(0);
                focus(chosen);
              }}
            >
              {t("取消", "Cancel")}
            </button>
            <button
              className="rf-action"
              disabled={!n}
              onClick={() => {
                C(n - 1);
                focus(n - 1);
                N(0);
              }}
            >
              {t("确认", "Confirm")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
