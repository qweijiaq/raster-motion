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
  const ease = "var(--dur) var(--flow)";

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
        data-study="quiz-reveal"
        data-folio="type leaf type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div
            aria-hidden
            style={{
              height: "13cqw",
              marginBottom: "3cqw",
              background: "var(--land) center 54%/cover",
              filter: "grayscale(.66)",
            }}
          />
          <div className="rm-h">
            {t("哪种字形适合对齐数字？", "Which figures align in columns?")}
          </div>
          <div className="rm-row" style={{ marginBlock: "4cqw" }}>
            {(cn ? ["比例数字", "等宽数字"] : ["Proportional", "Tabular"]).map(
              (s, i) => (
                <button
                  key={s}
                  aria-pressed={n === i + 1}
                  onClick={() => N(i + 1)}
                  style={{
                    padding: "3cqw",
                    width: "48%",
                    textAlign: "center",
                    background: n === i + 1 ? accent : "var(--soft)",
                    color: n === i + 1 ? bg : ink,
                    transition: "background " + ease,
                  }}
                >
                  {s}
                </button>
              ),
            )}
          </div>
          <div style={{ minHeight: "16cqw" }}>
            {n !== 0 && (
              <div className="rm-reveal" aria-live="polite">
                {n === 2 ? "✓ " : "× "}
                {t(
                  "等宽数字占用相同的宽度。",
                  "Tabular digits have equal widths.",
                )}
                <br />
                <button
                  className="rf-action"
                  onClick={() => {
                    N(0);
                    focus();
                  }}
                >
                  {t("再试一次", "Try again")}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
