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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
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
        data-study="concept-merge"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("概念整理", "Concepts")}</b>
            {n === 2 ? "02" : "04"}
          </div>
          <div
            className="rm-row"
            style={{ height: "20cqw", justifyContent: "start" }}
          >
            {["UI", "U.I.", "Interface", "UX"].map((s, i) => {
              const hide = i === 1 || i === 2;
              return (
                <span
                  key={s}
                  style={{
                    opacity: n === 2 && hide ? 0 : 1,
                    color: n === 1 && hide ? accent : ink,
                    fontWeight: 600,
                    transition:
                      "opacity " +
                      ease +
                      ", color " +
                      ease +
                      ", transform " +
                      ease,
                    transform:
                      n === 2 && i === 3 ? "translateX(-32cqw)" : "none",
                    padding: "2cqw",
                    background: "var(--soft)",
                    textDecoration: n === 1 && hide ? "line-through" : "none",
                  }}
                >
                  {s}
                </span>
              );
            })}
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
                  {t("取消", "Cancel")}
                </button>
                <button
                  className="rf-action"
                  onClick={() => {
                    N(2);
                    focus();
                  }}
                >
                  {t("合并为 UI", "Merge into UI")}
                </button>
              </>
            ) : (
              <button className="rf-action" onClick={() => N(n ? 0 : 1)}>
                {n ? t("重置", "Reset") : t("预览合并", "Preview merge")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
