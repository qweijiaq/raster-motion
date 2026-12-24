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
  function printArt(i: number) {
    return <PrintPlate index={i + 11} mono={alt} />;
  }
  function change(value: number) {
    N(value);
    focus(value);
  }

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
        data-study="popup-origin"
        data-folio="stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={{
            width: "73%",
            height: "47cqw",
            background: "var(--rm-panel)",
            padding: "5cqw",
            position: "relative",
            boxShadow: "0 2cqw 4cqw #0001",
          }}
          onKeyDown={(e) => {
            if (n && e.key === "Escape") {
              change(0);
              e.stopPropagation();
            }
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) N(0);
          }}
        >
          <div className="rm-k">Swiss Post　 8001</div>
          <div
            style={{
              fontFamily: "Georgia",
              marginTop: "13cqw",
              fontSize: "5cqw",
            }}
          >
            Limmatquai
            <br />
            Zürich
          </div>
          <button
            className="rf-action"
            aria-expanded={!!n}
            aria-label={t("查看邮票", "Stamp details")}
            style={{
              position: "absolute",
              right: "4cqw",
              top: "4cqw",
              width: "14cqw",
              height: "17cqw",
              transform: "rotate(5deg)",
            }}
            onClick={() => change(1 - n)}
          >
            {printArt(3)}
          </button>
          {n === 1 && (
            <div
              role="region"
              className="rm-reveal"
              aria-label={t("说明", "Details")}
              style={{
                position: "absolute",
                top: "22cqw",
                right: "3cqw",
                width: "53cqw",
                padding: "3cqw",
                background: ink,
                color: bg,
                borderRadius: "1cqw",
                transformOrigin: "top right",
              }}
            >
              <b>{t("山地系列", "Alpine series")}</b>
              <div className="rm-row">
                1986 · 60 ct
                <button
                  aria-label={t("关闭", "Close")}
                  className="rf-square"
                  onClick={() => change(0)}
                >
                  ×
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
