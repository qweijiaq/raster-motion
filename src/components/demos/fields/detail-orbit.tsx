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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const words = cn ? ["海风", "潮汐", "洋流"] : ["Wind", "Tide", "Flow"];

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
        data-study="detail-orbit"
        data-folio="night graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "100%", height: "100%", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "left",
              transform: n ? "scale(.55)" : "none",
              transition: "transform " + ease,
            }}
          >
            <svg viewBox="0 0 100 75" width="100%">
              <path
                d="M20 42L49 20 80 46Z"
                fill="none"
                stroke={ink}
                strokeWidth=".5"
              />
            </svg>
            {words.map((s, i) => (
              <button
                key={s}
                onClick={() => N(i + 1)}
                style={{
                  position: "absolute",
                  left: [20, 49, 80][i] + "%",
                  top: [42, 20, 46][i] + "cqw",
                  transform: "translate(-50%,-50%)",
                  width: "19cqw",
                  height: "19cqw",
                  background: n === i + 1 ? accent : ink,
                  color: bg,
                  textAlign: "center",
                  borderRadius: "50%",
                  fontSize: "4cqw",
                }}
              >
                {s}
              </button>
            ))}
          </div>
          {n > 0 && (
            <div
              key={n}
              className="rm-reveal"
              style={{
                position: "absolute",
                right: "5%",
                top: "22%",
                width: "37%",
                background: "var(--rm-panel)",
                padding: "4cqw",
              }}
            >
              <b>{words[n - 1]}</b>
              <div style={{ marginBlock: "4cqw" }}>
                {n + 2} {t("篇来源", "sources")}
              </div>
              <button
                className="rf-action"
                onClick={() => {
                  N(0);
                  focus(n - 1);
                }}
              >
                {t("关闭", "Close")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
