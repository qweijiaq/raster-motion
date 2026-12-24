"use client";
import React, { useState, useRef, useEffect, useId } from "react";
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
  const [dir, orient] = useState(0);
  function navigate(to: number) {
    if (to !== n) {
      orient(Math.sign(to - n));
      N(to);
    }
  }

  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const focus = (node: HTMLElement | null | undefined) => {
    if (!box.current?.closest("[inert]")) node?.focus({ preventScroll: true });
  };
  const flow = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "3cqw",
  };
  const action: React.CSSProperties = {
    background: ink,
    color: bg,
    padding: "2.5cqw 5cqw",
    borderRadius: ".8cqw",
    fontWeight: 550,
  };
  const panel: React.CSSProperties = {
    background: "var(--rm-panel)",
    borderRadius: ".8cqw",
    padding: "4cqw",
  };
  const dim = "var(--ink-secondary, currentColor)";
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.26,.08,.18,1)",
    "--gap": "2cqw",
  } as React.CSSProperties;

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
        data-study="page-nav"
        data-folio="night dials type"
        data-mono={alt}
        data-state={n}
        data-nav={dir > 0 ? "in" : dir < 0 ? "out" : undefined}
        style={css}
      >
        {/* standalone field skin */}
        <div style={{ width: "79%", fontSize: "3.8cqw" }}>
          <div
            aria-live="polite"
            style={{
              textAlign: "center",
              marginBottom: "7cqw",
              fontSize: "11cqw",
              lineHeight: 1,
              fontWeight: 550,
            }}
          >
            <span
              key={n}
              className="rm-reveal"
              style={{ display: "inline-block" }}
            >
              0{n + 1}
            </span>
            <span style={{ fontSize: "4cqw", color: dim }}> / 05</span>
          </div>
          <nav aria-label={t("分页", "Pages")} style={row}>
            {[-1, 0, 1, 2, 3, 4, 5].map((i, j) => {
              const prev = i < 0,
                next = i > 4;
              return (
                <button
                  key={i}
                  aria-label={
                    prev
                      ? t("上一页", "Previous")
                      : next
                        ? t("下一页", "Next")
                        : String(i + 1)
                  }
                  aria-current={n === i ? "page" : undefined}
                  disabled={(prev && !n) || (next && n === 4)}
                  style={{
                    width: "8cqw",
                    height: "8cqw",
                    textAlign: "center",
                    transition: "color " + flow + ",background-color " + flow,
                    color: i === n ? bg : ink,
                    background: i === n ? ink : "transparent",
                  }}
                  onClick={() => {
                    const a = prev ? n - 1 : next ? n + 1 : i;
                    navigate(a);
                    if ((prev && a === 0) || (next && a === 4))
                      focus(box.current?.querySelectorAll("button")[a + 1]);
                  }}
                >
                  {prev ? "←" : next ? "→" : i + 1}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
