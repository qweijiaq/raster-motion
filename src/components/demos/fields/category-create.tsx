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
  const [category, C] = useState(t("游记", "Travel")),
    [s, S] = useState(t("建筑", "Architecture"));
  const field = useRef<HTMLInputElement>(null);
  function add() {
    if (s.trim()) {
      C(s.trim());
      S("");
      N(0);
      focus();
    }
  }
  useEffect(() => {
    if (n && !box.current?.closest("[inert]"))
      field.current?.focus({ preventScroll: true });
  }, [n]);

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
        data-study="category-create"
        data-folio="board leaf type wax exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={2} mono={alt} />
          </div>
          <div className="rm-h">{t("石桥札记", "Stone bridges")}</div>
          <div className="rm-row" style={{ height: "16cqw" }}>
            <b
              key={category}
              className="rm-lit"
              style={{
                maxWidth: "55%",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
            >
              {category}
            </b>
            <button
              className="rf-action"
              aria-expanded={!!n}
              onClick={() => N(1 - n)}
            >
              ＋ {t("分类", "Category")}
            </button>
          </div>
          <div style={{ height: "11cqw" }}>
            {!!n && (
              <div className="rm-row rm-reveal">
                <input
                  ref={field}
                  aria-label={t("分类名", "Name")}
                  style={{
                    width: "50%",
                    background: "var(--rm-panel)",
                    padding: "2cqw",
                  }}
                  value={s}
                  onChange={(e) => S(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing) return;
                    if (e.key === "Enter") add();
                    if (e.key === "Escape") {
                      e.stopPropagation();
                      N(0);
                      focus();
                    }
                  }}
                />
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
                  disabled={!s.trim()}
                  onClick={add}
                >
                  {t("添加", "Add")}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
