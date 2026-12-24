"use client";
import { PrintPlate } from "../PrintPlate";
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
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const [q, Q] = useState(t("光", "Light"));
  const rows = cn ? ["晨光", "光圈"] : ["Morning light", "Light aperture"];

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
        data-study="result-return"
        data-folio="board leaf exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={10} mono={alt} />
          </div>
          {!n ? (
            <>
              <input
                aria-label={t("搜索", "Search")}
                style={{
                  background: "var(--soft)",
                  width: "100%",
                  padding: "3cqw",
                  marginBottom: "4cqw",
                }}
                value={q}
                onChange={(e) => Q(e.target.value)}
              />
              {rows
                .filter((s) => s.toLowerCase().includes(q.toLowerCase()))
                .map((s) => (
                  <button
                    key={s}
                    className="rm-row"
                    style={{ width: "100%", height: "12cqw" }}
                    onClick={() => {
                      N(rows.indexOf(s) + 1);
                      focus();
                    }}
                  >
                    {s}　↗
                  </button>
                ))}
            </>
          ) : (
            <div className="rm-reveal">
              <button
                className="rf-action"
                onClick={() => {
                  focus(
                    rows
                      .filter((s) => s.toLowerCase().includes(q.toLowerCase()))
                      .indexOf(rows[n - 1]),
                  );
                  N(0);
                }}
              >
                ← {t("返回搜索", "Back to results")}
              </button>
              <div className="rm-h">{rows[n - 1]}</div>
              <div className="rm-body" style={{ marginTop: "3cqw" }}>
                {n === 1
                  ? t("日出前后光线柔和。", "Soft light at dawn.")
                  : t("光圈影响景深。", "Aperture affects depth of field.")}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
