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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 320) / speedScale;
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
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const [ready, R] = useState(true),
    [ok, O] = useState(false);
  useEffect(() => {
    if (!ready) {
      const id = setTimeout(() => R(true), 560);
      return () => clearTimeout(id);
    }
  }, [n, ready]);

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
        data-study="estimate-wait"
        data-folio="meter night type wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <svg
            viewBox="0 0 36 30"
            aria-hidden
            style={{ width: "19cqw", height: "16cqw", marginBottom: "3cqw" }}
          >
            {Array.from({ length: [1, 5, 9][n] }, (_, i) => (
              <rect
                key={i}
                width="16"
                height="23"
                y="3"
                x={2 + i * 2}
                fill={i === 0 ? accent : bg}
                stroke={ink}
                strokeWidth=".6"
                transform={"rotate(" + (i - 2) * 3 + " 18 23)"}
              />
            ))}
          </svg>
          <div className="rf-bar">
            {(cn ? ["一页", "一章", "全书"] : ["Page", "Chapter", "Book"]).map(
              (s, i) => (
                <button
                  className={i === n ? "rf-action" : ""}
                  aria-pressed={i === n}
                  key={s}
                  onClick={() => {
                    N(i);
                    R(false);
                    O(false);
                  }}
                >
                  {s}
                </button>
              ),
            )}
          </div>
          <div
            aria-live="polite"
            key={String(ready)}
            className="rf-title rm-reveal"
          >
            {ready ? ["¥0.01", "¥0.12", "¥1.36"][n] : "—"}
          </div>
          <div className="rm-row" style={{ marginTop: "5cqw" }}>
            {t("示例估算", "Demo estimate")}
            <button
              className="rf-action"
              disabled={!ready || ok}
              onClick={() => O(true)}
            >
              {ok ? "✓" : t("模拟确认", "Mock confirm")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
