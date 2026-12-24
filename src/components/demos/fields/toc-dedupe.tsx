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
  const ease = "var(--dur) var(--flow)";
  const pad = (i: number) => String(i).padStart(2, "0");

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
        data-study="toc-dedupe"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          {["A  /  intro", "B  /  type", "A  /  intro", "C  /  color"].map(
            (s, i) => (
              <div
                key={i}
                style={{
                  overflow: "hidden",
                  height: n === 2 && i === 2 ? 0 : "10cqw",
                  color: n === 1 && i === 2 ? accent : ink,
                  transition: "height " + ease,
                  textDecoration: n === 1 && i === 2 ? "line-through" : "none",
                }}
              >
                {pad(i + 1)}　{s}
              </div>
            ),
          )}
          <div className="rm-row">
            <button className="rf-action" onClick={() => N(n ? 0 : 1)}>
              {n === 2
                ? t("重置", "Reset")
                : n
                  ? t("取消", "Cancel")
                  : t("检查重复", "Check duplicates")}
            </button>
            {n === 1 && (
              <button
                onClick={() => {
                  N(2);
                  focus();
                }}
              >
                {t("合并 01 和 03", "Merge 01 & 03")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
