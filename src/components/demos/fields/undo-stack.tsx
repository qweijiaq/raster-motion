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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 360) / speedScale;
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
    "--flow": "cubic-bezier(.22,1,.36,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  function printArt(i: number) {
    return <PrintPlate index={i + 6} mono={alt} />;
  }

  const ease = "var(--dur) var(--flow)";
  const [history, H] = useState<number[]>([]);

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
        data-study="undo-stack"
        data-folio="board stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ height: "55cqw" }}>
          <div style={{ height: "44cqw" }}>
            {(cn
              ? ["构成研究", "潮汐记录", "地形草图"]
              : ["Composition", "Tide log", "Topography"]
            ).map((s, i) => {
              const gone = history.includes(i);
              return (
                <div
                  key={i}
                  inert={gone}
                  style={{
                    display: "grid",
                    gridTemplateRows: gone ? "0fr" : "1fr",
                    opacity: gone ? 0 : 1,
                    transform: gone ? "translateX(14cqw) scale(.96)" : "none",
                    transition: gone
                      ? "grid-template-rows " +
                        ease +
                        ", opacity " +
                        ms * 0.55 +
                        "ms ease-out, transform " +
                        ease
                      : "grid-template-rows " +
                        ease +
                        ", opacity " +
                        ms * 0.72 +
                        "ms ease-out, transform " +
                        ease,
                  }}
                >
                  <div style={{ overflow: "hidden" }}>
                    <div
                      className="rm-row"
                      style={{ height: "14cqw", paddingInline: "1cqw" }}
                    >
                      <div style={{ width: "9cqw", height: "11cqw" }}>
                        {printArt(i)}
                      </div>
                      <strong style={{ marginRight: "auto" }}>{s}</strong>
                      <button
                        aria-label={t("移走", "Remove ") + s}
                        onClick={() => {
                          H([...history, i]);
                          N(n + 1);
                          focus(3);
                        }}
                        className="rf-square"
                      >
                        −
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {history.length > 0 && (
            <div className="rm-row rm-reveal">
              <span>
                {t("已移走", "Removed")} {history.length}
              </span>
              <button
                className="rf-action"
                onClick={() => {
                  focus(history[history.length - 1]);
                  H(history.slice(0, -1));
                  N(n + 1);
                }}
              >
                {t("撤销", "Undo")} ↶
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
