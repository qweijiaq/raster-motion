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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const sample = t("海边的房间", "A room by the sea");
  const [s, S] = useState(sample),
    ref = useRef<HTMLInputElement>(null);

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
        data-study="clear-field"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "76%" }}>
          <div className="rf-bar">
            <b>{t("搜索笔记", "Search notes")}</b>
            <span>{s.length}</span>
          </div>
          <div
            className="rm-row"
            style={{
              padding: "3cqw",
              background: "var(--rm-panel)",
              borderRadius: "1.6cqw",
            }}
          >
            <input
              ref={ref}
              style={{ width: "77%", fontSize: "4cqw", color: ink }}
              value={s}
              aria-label={t("搜索词", "Search text")}
              placeholder={t("输入关键词", "Type a word")}
              onChange={(e) => S(e.target.value)}
              onKeyDown={(e) => {
                if (s && e.key === "Escape" && !e.nativeEvent.isComposing) {
                  e.stopPropagation();
                  S("");
                }
              }}
            />
            <button
              className="rf-square"
              aria-label={s ? t("清空", "Clear") : t("恢复示例", "Restore")}
              onClick={() => {
                S(s ? "" : sample);
                N(n + 1);
                ref.current?.focus({ preventScroll: true });
              }}
            >
              <span
                style={{
                  transition: "transform " + ease,
                  transform: s ? "rotate(45deg)" : "none",
                }}
              >
                +
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
