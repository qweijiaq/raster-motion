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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 220) / speedScale;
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
    "--flow": "cubic-bezier(.18,.66,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  function printArt(i: number) {
    return <PrintPlate index={i + 6} mono={alt} />;
  }

  const ease = "var(--dur) var(--flow)";
  function back() {
    N(n === 1 ? 0 : 2);
    focus(n === 1 ? 0 : 0);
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
        data-study="page-overlay"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          onKeyDown={(e) => {
            if (e.key === "Escape" && n !== 2) {
              e.stopPropagation();
              back();
            }
          }}
        >
          {n === 2 ? (
            <button
              className="rf-action"
              onClick={() => {
                N(0);
                focus();
              }}
            >
              {t("打开样页", "Open sample")}
            </button>
          ) : (
            <div
              style={{
                background: "var(--rm-panel)",
                color: ink,
                padding: "5cqw",
                width: "58cqw",
                boxShadow: "0 1cqw 4cqw #0002",
              }}
            >
              <div className="rf-bar">
                <b>Architecture</b>12
              </div>
              <div
                style={{
                  height: "14cqw",
                  overflow: "hidden",
                  opacity: n ? 0.45 : 1,
                  transition: "opacity " + ease,
                }}
              >
                {printArt(2)}
              </div>
              <button
                style={{
                  marginBlock: "3cqw",
                  background: n
                    ? "color-mix(in srgb,var(--ac) 19%,transparent)"
                    : "var(--soft)",
                  transition: "background " + ease,
                }}
                aria-pressed={!!n}
                onClick={() => N(1 - n)}
              >
                {t("建筑与影子的关系", "Architecture and shade")}
              </button>
              <div className="rm-row">
                <span aria-live="polite">
                  {n ? t("已选中", "Selected") : "PDF"}
                </span>
                <button onClick={back} className="rf-action">
                  {n ? t("取消", "Deselect") : t("关闭", "Close")}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
