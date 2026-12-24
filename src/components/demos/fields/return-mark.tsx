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
  const articles = cn
    ? ["字与纸", "留白的尺度", "装帧之美"]
    : ["Type on paper", "Measuring space", "Binding"];
  const [last, L] = useState(-1);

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
        data-study="return-mark"
        data-folio="leaf"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          {!n ? (
            <>
              <div className="rf-bar">
                <b>{t("延伸阅读", "Related reading")}</b>
                <span>03</span>
              </div>
              {articles.map((s, i) => (
                <button
                  key={s}
                  className={"rm-row " + (last === i ? "rm-lit" : "")}
                  style={{ width: "100%", height: "12cqw", fontSize: "4.5cqw" }}
                  onClick={() => {
                    L(i);
                    N(1);
                    focus();
                  }}
                >
                  {s}
                  <span>↗</span>
                </button>
              ))}
            </>
          ) : (
            <div className="rm-reveal">
              <div className="rm-h">{articles[last]}</div>
              <div className="rm-body" style={{ marginBlock: "5cqw" }}>
                {
                  (cn
                    ? [
                        "纸的粗细影响油墨的边界。",
                        "页边距给手指留出位置。",
                        "书脊决定摊开的角度。",
                      ]
                    : [
                        "Paper grain alters the edge of ink.",
                        "Margins leave room for fingers.",
                        "The spine sets the opening angle.",
                      ])[last]
                }
              </div>
              <button
                className="rf-action"
                onClick={() => {
                  N(0);
                  focus(last);
                }}
              >
                ← {t("返回", "Back")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
