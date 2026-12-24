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
        data-study="image-usage"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page rm-row">
          <div style={{ height: "44cqw", width: "32cqw" }}>
            <img
              src="/plates/ridge.jpg"
              draggable={false}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "saturate(.72)",
              }}
            />
          </div>
          <div style={{ width: "47%" }}>
            <b>Peak.png</b>
            {n > 0 && (
              <div className="rm-reveal">
                {t("仍被引用", "In use")}
                <br />
                01　{t("行记", "Diary")}
                <br />
                02　{t("路线", "Routes")}
              </div>
            )}
            <button
              onClick={() => N(n ? 0 : 1)}
              className="rf-action"
              aria-expanded={n > 0}
            >
              {n ? t("收起", "Close") : t("查看引用", "Check usage")}
            </button>
            {n === 1 && (
              <button
                onClick={() => {
                  N(2);
                  focus();
                }}
              >
                {t("模拟移除", "Try removal")}
              </button>
            )}
            {n === 2 && (
              <div role="status">{t("图片已保留", "Image kept")}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
