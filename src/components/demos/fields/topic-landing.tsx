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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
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
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const labels = cn ? ["字体", "纸张", "印刷"] : ["Type", "Paper", "Press"];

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
        data-study="topic-landing"
        data-folio="night "
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          {n ? (
            <>
              <button
                className="rf-action"
                onClick={() => {
                  focus(n - 1);
                  N(0);
                }}
              >
                ← {t("主题列表", "Topics")}
              </button>
              <div
                className="rm-row"
                style={{ height: "37cqw", position: "relative" }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: "100%",
                    background: ink,
                    height: ".4cqw",
                  }}
                />
                {[(n + 1) % 3, n - 1, n % 3].map((v, i) => (
                  <span
                    key={i}
                    className="rm-reveal"
                    style={{
                      position: "relative",
                      animationDelay: i === 1 ? "0ms" : ms * 0.65 + "ms",
                      background: i === 1 ? ink : "var(--rm-panel)",
                      color: i === 1 ? bg : ink,
                      width: i === 1 ? "25cqw" : "18cqw",
                      aspectRatio: "1",
                      display: "grid",
                      placeItems: "center",
                      borderRadius: "50%",
                    }}
                  >
                    {labels[v]}
                  </span>
                ))}
              </div>
            </>
          ) : (
            labels.map((s, i) => (
              <button
                className="rm-row"
                key={s}
                style={{ height: "15cqw", width: "100%", fontSize: "5cqw" }}
                onClick={() => {
                  N(i + 1);
                  focus();
                }}
              >
                {s}
                <span>↗</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
