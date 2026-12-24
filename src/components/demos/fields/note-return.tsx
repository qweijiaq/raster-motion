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
  const move = (i: number) => {
    N(i);
    focus();
  };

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
        data-study="note-return"
        data-folio="quiet sky"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={{ width: "78%" }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && n) {
              e.stopPropagation();
              move(0);
            }
          }}
        >
          {n === 2 ? (
            <div className="rm-reveal">
              <div className="rm-h">{t("脚注 01", "Note 01")}</div>
              <div style={{ marginBlock: "5cqw" }}>
                {t(
                  "雪线是山地常年积雪区的下界。朝向、降雪和夏季气温，都会影响它的高度。",
                  "The snow line marks the lower limit of lasting snow. Its altitude varies with exposure, snowfall and summer temperatures.",
                )}
              </div>
              <button className="rm-on" onClick={() => move(3)}>
                ← {t("回到原句", "Return to text")}
              </button>
            </div>
          ) : (
            <>
              <svg
                viewBox="0 0 160 34"
                width="100%"
                style={{ marginBottom: "3cqw" }}
                aria-hidden
              >
                <path
                  fill={ink}
                  d="M0 32L24 19 31 22 53 9 61 16 87 1 102 15 114 10 133 24 140 21 160 32Z"
                />
                <path
                  fill={bg}
                  d="M87 1L67 25 80 17 77 24 90 11 98 19Z M53 9L39 23 53 16 56 19Z M114 10L106 21 113 17 123 22Z"
                />
                <circle cx="25" cy="9" r="6" fill={accent} />
              </svg>
              <div className="rm-k">{t("山地笔记", "Alpine notes")}　/　08</div>
              <div
                className="rm-body"
                style={{ fontSize: "4.4cqw", marginTop: "3cqw" }}
              >
                {t("到了九月，山脊上方的雪线", "By September the snow line")}
                <button
                  className={n === 3 ? "rm-lit rm-on" : "rm-on"}
                  style={{
                    verticalAlign: "super",
                    fontSize: "3.8cqw",
                    paddingInline: "1cqw",
                  }}
                  aria-expanded={n === 1}
                  onClick={() => N(n === 1 ? 0 : 1)}
                >
                  [1]
                </button>
                {t("又低了一些。", "had fallen a little.")}
              </div>
              <div style={{ minHeight: "17cqw", paddingTop: "3cqw" }}>
                {n === 1 && (
                  <div className="rm-reveal">
                    <div>
                      {t(
                        "常年积雪区的下界。",
                        "The lower limit of lasting snow.",
                      )}
                    </div>
                    <button className="rm-on" onClick={() => move(2)}>
                      {t("读完整脚注", "Read full note")} →
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
