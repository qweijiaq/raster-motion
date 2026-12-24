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
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;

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
        data-study="quote-book"
        data-folio="leaf type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "76%" }}>
          {n === 2 ? (
            <div className="rm-reveal">
              <button
                onClick={() => {
                  N(1);
                  focus(1);
                }}
              >
                ← {t("返回笔记", "Back to note")}
              </button>
              <div className="rm-body" style={{ marginTop: "4cqw" }}>
                {t("火车钻出隧道。", "We left the tunnel. ")}
                <span className="rm-lit">
                  {t(
                    "窗外的雪亮得像一张白纸。",
                    "Snow shone like a blank page.",
                  )}
                </span>
                {t("有人拉上了窗帘。", " Someone drew the curtains.")}
              </div>
            </div>
          ) : (
            <>
              <button
                style={{ width: "100%" }}
                aria-expanded={!!n}
                className="rm-row"
                onClick={() => N(1 - n)}
              >
                <span
                  style={{
                    width: "18cqw",
                    height: "26cqw",
                    background: accent,
                    color: bg,
                    display: "grid",
                    alignItems: "end",
                    padding: "2cqw",
                    boxShadow: "inset 1.2cqw 0 #0002",
                    fontWeight: 600,
                  }}
                >
                  <svg viewBox="0 0 50 55" width="100%" aria-hidden>
                    <path fill={bg} d="M0 49 22 8 31 26 37 20 50 49Z" />
                    <circle cx="39" cy="9" r="5" fill={bg} />
                  </svg>
                  02
                </span>
                <span className="rm-h">{t("雪国来信", "Snow mail")}</span>
                <span>{n ? "−" : "＋"}</span>
              </button>
              {n === 1 && (
                <div className="rm-reveal" style={{ marginTop: "4cqw" }}>
                  <div>
                    {t(
                      "用光写出车厢里的安静。",
                      "Using light to describe silence.",
                    )}
                  </div>
                  <button
                    className="rm-on"
                    onClick={() => {
                      N(2);
                      focus();
                    }}
                  >
                    {t("回到原文", "Read passage")} →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
