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
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const [open, O] = useState(true);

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
        data-study="margin-shelf"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <button
              className="rf-action"
              onClick={() => O(!open)}
              aria-expanded={open}
            >
              {t("批注栏", "Notes")}　{n}
            </button>
            <button aria-pressed={!!n} onClick={() => N(1 - n)}>
              {n ? t("移除", "Remove") : t("划线", "Underline")}
            </button>
          </div>
          <div className="rm-row" style={{ height: "30cqw" }}>
            <div className="rm-body">
              {t("小路尽头，", "At the end, ")}
              <span
                style={{
                  boxShadow: n ? "inset 0 -.4cqw " + accent : "none",
                  transition: "box-shadow " + ease,
                }}
              >
                {t("灯塔还亮着。", "the light was on.")}
              </span>
            </div>
            {open && (
              <div
                className="rm-reveal"
                style={{
                  width: "36%",
                  flexShrink: 0,
                  background: "var(--soft)",
                  padding: "3cqw",
                }}
              >
                {n ? (
                  <span className="rm-lit">
                    {t("灯塔还亮着。", "The light was on.")}
                  </span>
                ) : (
                  t("暂无批注", "No notes")
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
