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
  const [mode, M] = useState(0);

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
        data-study="history-scope"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            {[t("全部", "All"), t("文章", "Posts")].map((s, i) => (
              <button
                key={i}
                aria-pressed={i === n}
                className={i === n ? "rf-action" : ""}
                onClick={() => {
                  N(i);
                  M(0);
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="rf-title rm-reveal" key={String(n) + mode}>
            {mode === 2 ? 0 : n ? 3 : 8}
          </div>
          <div style={{ display: "flex", gap: ".9cqw", margin: "3cqw 0" }}>
            {Array.from({ length: 8 }, (_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: "5cqw",
                  background: mode === 1 ? accent : ink,
                  opacity:
                    mode === 2 ? 0 : n && i >= 3 && mode === 0 ? 0.12 : 1,
                  transform: mode === 2 ? "scaleY(0)" : "none",
                  transformOrigin: "bottom",
                  transition:
                    "opacity var(--dur),transform var(--dur) var(--flow),background var(--dur)",
                  transitionDelay: ms * i * 0.04 + "ms",
                }}
              />
            ))}
          </div>
          <div style={{ height: "12cqw" }} aria-live="polite">
            {mode === 1
              ? t(
                  "包括筛选之外的记录，共清空 8 条样例。",
                  "All 8 samples including hidden items.",
                )
              : mode === 2
                ? t("已清空样例", "Cleared")
                : t("当前可见记录", "Visible entries")}
          </div>
          <div className="rm-row">
            <button className="rf-action" onClick={() => M((mode + 1) % 3)}>
              {
                [
                  t("清空历史", "Clear"),
                  t("确认清空样例", "Confirm"),
                  t("重置", "Reset"),
                ][mode]
              }
            </button>
            {mode === 1 && (
              <button
                onClick={() => {
                  M(0);
                  focus(2);
                }}
              >
                {t("取消", "Cancel")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
