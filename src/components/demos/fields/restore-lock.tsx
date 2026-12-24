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
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  const [pending, P] = useState(-1);
  useEffect(() => {
    if (pending < 0) return;
    const id = setTimeout(() => {
      N((k) => k | (1 << pending));
      P(-1);
    }, 780);
    return () => clearTimeout(id);
  }, [pending]);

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
        data-study="restore-lock"
        data-folio="meter night wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("已删章节", "Deleted chapters")}</b>
            <span>{3 - arr(3).filter((i) => n & (1 << i)).length}</span>
          </div>
          {arr(3).map((i) => (
            <div
              key={i}
              inert={!!(n & (1 << i))}
              style={{
                overflow: "hidden",
                height: n & (1 << i) ? 0 : "13cqw",
                transition: "height " + ease,
              }}
            >
              <div className="rm-row" style={{ padding: "1cqw" }}>
                <b>
                  {t("章节 ", "Chapter ")} {pad(i + 1)}
                </b>
                <button
                  disabled={pending >= 0}
                  className="rf-action"
                  onClick={() => P(i)}
                >
                  {pending === i ? "…" : t("恢复", "Restore")}
                </button>
              </div>
            </div>
          ))}
          {n > 0 && (
            <button
              disabled={pending >= 0}
              onClick={() => {
                N(0);
                focus();
              }}
            >
              {t("重置样例", "Reset")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
