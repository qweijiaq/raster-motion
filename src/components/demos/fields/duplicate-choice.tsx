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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 260) / speedScale;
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
    "--flow": "cubic-bezier(.16,1,.3,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const i = n % 2;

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
        data-study="duplicate-choice"
        data-folio="type board  wax exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={3} mono={alt} />
          </div>
          <div className="rf-bar">
            {n < 2 ? (
              ["A", "B"].map((s, k) => (
                <button
                  className={k === i ? "rf-action" : ""}
                  aria-pressed={k === i}
                  key={s}
                  onClick={() => N(k)}
                >
                  {t("笔记 ", "Note ") + s}
                </button>
              ))
            ) : (
            <b className="rm-reveal" key="kept">
              {t("已保留 ", "Kept ") + ["A", "B"][i]}
            </b>
            )}
          </div>
          <div className="rm-body" style={{ height: "22cqw" }}>
            {t("清晨的街道", "The street was ")}
            <span className="rm-lit" key={i}>
              {i ? t("空无一人。", "empty.") : t("很安静。", "quiet.")}
            </span>
          </div>
          <button
            className="rf-action"
            onClick={() => {
              N(n < 2 ? n + 2 : 0);
              focus();
            }}
          >
            {n < 2 ? t("保留当前版本", "Keep this one") : t("重置", "Reset")}
          </button>
        </div>
      </div>
    </div>
  );
}
