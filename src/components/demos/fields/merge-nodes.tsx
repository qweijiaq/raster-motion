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
        data-study="merge-nodes"
        data-folio="night graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ textAlign: "center" }}>
          <div style={{ position: "relative", height: "40cqw" }}>
            {[t("字体设计", "Type"), t("字形设计", "Lettering")].map((s, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left:
                    n === 2
                      ? "29%"
                      : i
                        ? n
                          ? "47%"
                          : "56%"
                        : n
                          ? "11%"
                          : "2%",
                  width: "42%",
                  aspectRatio: 1,
                  display: "grid",
                  placeContent: "center",
                  color: bg,
                  background: i ? ink : accent,
                  opacity: n === 2 && i ? 0 : 1,
                  borderRadius: "50%",
                  transition: "transform " + ease + ", opacity " + ease,
                  transform: n === 1 && i ? "scale(.83)" : "none",
                }}
              >
                <b>{s}</b>
                <span>{i ? 3 : n === 2 ? 9 : 6}</span>
              </div>
            ))}
          </div>
          <div
            className="rm-row"
            style={{ justifyContent: "center", gap: "7cqw" }}
          >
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
                  {t("合并 9 篇", "Merge 9")}
                </button>
              </>
            ) : (
              <button
                className="rf-action"
                onClick={() => {
                  N(n ? 0 : 1);
                  focus();
                }}
              >
                {n ? t("重置样例", "Reset") : t("预览合并", "Preview merge")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
