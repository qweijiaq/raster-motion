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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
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
    "--land": "url(/plates/glacier.jpg)",
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const quotes = cn
    ? ["河道在春季变宽。", "冬季水位较低。"]
    : ["Rivers widen in spring.", "Winter water levels fall."];
  const [value, V] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (n && !box.current?.closest("[inert]"))
      ref.current?.focus({ preventScroll: true });
  }, [n]);
  function close() {
    focus(n - 1);
    N(0);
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
        data-study="quote-question"
        data-folio="photohead type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          className="rf-page"
          onKeyDown={(e) => {
            if (n && !e.nativeEvent.isComposing && e.key === "Escape") {
              e.stopPropagation();
              close();
            }
          }}
        >
          {quotes.map((s, i) => (
            <button
              className="rm-body"
              aria-pressed={i + 1 === n}
              key={s}
              style={{
                display: "block",
                height: "12cqw",
                background: n === i + 1 ? "var(--soft)" : "transparent",
                transition: "background " + ease,
              }}
              onClick={() => N(i + 1)}
            >
              {s}
            </button>
          ))}
          <div style={{ height: "25cqw", marginTop: "4cqw" }}>
            {n ? (
              <div className="rm-reveal">
                <div className="rm-row">
                  <span>“{quotes[n - 1]}”</span>
                  <button className="rf-action" onClick={close}>
                    {t("取消", "Cancel")}
                  </button>
                </div>
                <input
                  ref={ref}
                  aria-label={t("问题", "Question")}
                  value={value}
                  onChange={(e) => V(e.target.value)}
                  placeholder={t("写个问题…", "Draft a question")}
                  style={{
                    padding: "2cqw",
                    background: "var(--soft)",
                    width: "100%",
                  }}
                />
              </div>
            ) : (
              t("点选一句，写下问题。", "Select a line to draft a question.")
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
