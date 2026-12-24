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
  const extra = t("请附上原文。", " Add the source.");
  const [s, S] = useState(
    t("作者如何看待通勤？", "How does the author view commuting?"),
  );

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
        data-study="prompt-join"
        data-folio="type board leaf wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div
            aria-hidden
            style={{
              height: "13cqw",
              marginBottom: "3cqw",
              background: "var(--land) center 54%/cover",
              filter: "grayscale(.66)",
            }}
          />
          <textarea
            aria-label={t("问题", "Question")}
            style={{
              appearance: "none",
              border: 0,
              background: "var(--rm-panel)",
              color: ink,
              font: "inherit",
              resize: "none",
              borderRadius: "1.5cqw",
              padding: "4cqw",
              width: "100%",
              height: "24cqw",
            }}
            value={s}
            onChange={(e) => S(e.target.value)}
          />
          <div style={{ minHeight: "19cqw" }}>
            <button
              className="rf-action"
              onClick={() => N(1 - n)}
              aria-expanded={!!n}
            >
              ＋ {extra}
            </button>
            {n === 1 && (
              <div className="rm-row rm-reveal">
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
                    S(s.endsWith(extra) ? s : s + extra);
                    N(0);
                    focus();
                  }}
                >
                  {t("追加到末尾", "Append")}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
