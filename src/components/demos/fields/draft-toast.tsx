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
  const [last, keep] = useState(1);
  const [revision, renew] = useState(0);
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
  useEffect(() => {
    if (n === 1) {
      const id = setTimeout(() => N(0), 1900);
      return () => clearTimeout(id);
    }
  }, [n, revision]);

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
        data-study="draft-toast"
        data-folio="board  wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("编辑器", "Editor")}</b> <span>132 {t("字", "words")}</span>
          </div>
          <div className="rm-row">
            <button
              className="rf-action"
              onClick={() => {
                keep(1);
                N(1);
                renew((r) => r + 1);
              }}
            >
              {t("保存样稿", "Save draft")}
            </button>
            <button
              onClick={() => {
                keep(2);
                N(2);
              }}
            >
              {t("模拟更新", "Simulate update")}
            </button>
          </div>
          <div style={{ height: "20cqw", marginTop: "5cqw" }} role="status">
            <div
              inert={!n}
              aria-hidden={!n}
              className="rm-row"
              style={{
                opacity: n ? 1 : 0,
                transform: n ? "none" : "translateY(2cqw)",
                transition:
                  "opacity " +
                  ms * (n ? 0.75 : 0.55) +
                  "ms,transform " +
                  ms * (n ? 1 : 0.65) +
                  "ms var(--flow)",
                background: ink,
                color: bg,
                borderRadius: "1cqw",
                padding: "4cqw",
              }}
            >
              {last === 1
                ? t("草稿已保存", "Draft saved")
                : t("有更新，请先保存草稿", "Update ready. Save first.")}
              {last === 2 && (
                <button
                  onClick={() => {
                    N(0);
                    focus(1);
                  }}
                >
                  {t("稍后", "Later")}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
