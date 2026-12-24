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
  const a = t(
      "我们在天将要亮的时候出发。",
      "We set off as the sun began to rise.",
    ),
    b = t("天亮时，我们出发了。", "We set off at dawn.");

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
        data-study="paragraph-rewrite"
        data-folio="leaf type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("原稿", "Draft")}</b>
            <span>§ 03</span>
          </div>
          <div style={{ minHeight: "29cqw" }}>
            <div
              key={n === 2 ? 2 : 0}
              className="rm-body rm-reveal"
              style={{
                fontSize: "4.4cqw",
                textDecoration: n === 1 ? "line-through" : "none",
              }}
            >
              {n === 2 ? b : a}
            </div>
            {n === 1 && (
              <div
                className="rm-body rm-reveal"
                style={{ color: accent, marginTop: "2cqw" }}
              >
                {b}
              </div>
            )}
          </div>
          <div className="rm-row">
            {n === 1 ? (
              <>
                <button
                  onClick={() => {
                    N(0);
                    focus();
                  }}
                >
                  {t("保留原稿", "Keep original")}
                </button>
                <button
                  className="rf-action"
                  onClick={() => {
                    N(2);
                    focus();
                  }}
                >
                  {t("采用", "Apply")} ↵
                </button>
              </>
            ) : (
              <button
                className="rf-action"
                onClick={() => {
                  N(n ? 0 : 1);
                  focus();
                }}
              >
                {n ? t("撤销", "Undo") : t("预览改写", "Preview edit")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
